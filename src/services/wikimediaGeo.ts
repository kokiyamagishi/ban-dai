import { Language, PhotoCredit } from '../types';

export interface NearbyPublicPhoto {
  id: string;
  title: string;
  thumbUrl: string;
  distanceKm: number;
  credit: PhotoCredit;
}

export interface NearbyWikiArticle {
  pageid: number;
  title: string;
  extract: string;
  url: string;
  distanceKm: number;
  thumbUrl?: string;
  lang: 'ja' | 'en' | 'lo';
}

export interface NearbyPublicData {
  photos: NearbyPublicPhoto[];
  articles: NearbyWikiArticle[];
}

const cache = new Map<string, NearbyPublicData>();

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchNearbyCommonsPhotos(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<NearbyPublicPhoto[]> {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'geosearch',
    ggscoord: `${lat}|${lon}`,
    ggsradius: '10000',
    ggsnamespace: '6',
    ggslimit: '8',
    prop: 'imageinfo|coordinates',
    iiprop: 'url|extmetadata|mime|size',
    iiurlwidth: '720',
  });

  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, {
    signal,
  });
  if (!res.ok) return [];
  const data = await res.json();
  const pages = Object.values(data?.query?.pages ?? {}) as Record<string, unknown>[];

  const items: NearbyPublicPhoto[] = [];
  for (const page of pages) {
    const imageinfo = (page.imageinfo as Record<string, unknown>[] | undefined)?.[0];
    if (!imageinfo) continue;
    const mime = String(imageinfo.mime ?? '');
    if (!mime.startsWith('image/jpeg') && !mime.startsWith('image/png')) continue;

    const thumbUrl = String(imageinfo.thumburl ?? imageinfo.url ?? '');
    if (!thumbUrl) continue;

    const coords = (page.coordinates as { lat: number; lon: number }[] | undefined)?.[0];
    const distKm = coords ? haversineKm(lat, lon, coords.lat, coords.lon) : 0;

    const meta = (imageinfo.extmetadata as Record<string, { value?: string }> | undefined) ?? {};
    const rawAuthor = stripHtml(meta.Artist?.value ?? 'Wikimedia Commons');
    const author =
      rawAuthor.startsWith('No machine-readable') || !rawAuthor
        ? 'Wikimedia Commons'
        : rawAuthor.slice(0, 48);
    const license = stripHtml(meta.LicenseShortName?.value ?? 'CC BY-SA').slice(0, 28);
    const rawTitle = String(page.title ?? '')
      .replace(/^File:/, '')
      .replace(/\.[a-zA-Z0-9]+$/, '')
      .replace(/_/g, ' ');

    // Skip orbital ISS space-station snapshots so ground-level local photos surface first
    if (/^ISS\d+/i.test(rawTitle) || /\b(map|locator|coat of arms|flag of)\b/i.test(rawTitle)) {
      continue;
    }

    items.push({
      id: String(page.pageid ?? thumbUrl),
      title: rawTitle.slice(0, 80),
      thumbUrl,
      distanceKm: Number(distKm.toFixed(1)),
      credit: {
        author,
        license,
        sourceUrl: String(imageinfo.descriptionurl ?? ''),
      },
    });
  }

  return items.sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 6);
}

async function fetchNearbyWikipedia(
  wikiLang: 'ja' | 'en' | 'lo',
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<NearbyWikiArticle[]> {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'geosearch',
    ggscoord: `${lat}|${lon}`,
    ggsradius: '10000',
    ggslimit: '4',
    prop: 'extracts|info|coordinates|pageimages',
    exintro: '1',
    explaintext: '1',
    exsentences: '2',
    inprop: 'url',
    pithumbsize: '240',
  });

  const res = await fetch(`https://${wikiLang}.wikipedia.org/w/api.php?${params.toString()}`, {
    signal,
  });
  if (!res.ok) return [];
  const data = await res.json();
  const pages = Object.values(data?.query?.pages ?? {}) as Record<string, unknown>[];

  const articles: NearbyWikiArticle[] = [];
  for (const page of pages) {
    const title = String(page.title ?? '').trim();
    const url = String(page.fullurl ?? '');
    if (!title || !url) continue;
    const coords = (page.coordinates as { lat: number; lon: number }[] | undefined)?.[0];
    const distKm = coords ? haversineKm(lat, lon, coords.lat, coords.lon) : 0;
    const extract = String(page.extract ?? '').replace(/\s+/g, ' ').trim();
    const thumb = (page.thumbnail as { source?: string } | undefined)?.source;

    articles.push({
      pageid: Number(page.pageid ?? 0),
      title,
      extract: extract.slice(0, 170),
      url,
      distanceKm: Number(distKm.toFixed(1)),
      thumbUrl: thumb,
      lang: wikiLang,
    });
  }

  return articles.sort((a, b) => a.distanceKm - b.distanceKm);
}

export async function fetchNearbyPublicData(
  coordinates: [number, number],
  language: Language,
  signal?: AbortSignal
): Promise<NearbyPublicData> {
  const [lon, lat] = coordinates;
  const key = `${lat.toFixed(3)},${lon.toFixed(3)},${language}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const primaryWiki: 'ja' | 'en' | 'lo' = language === 'ja' ? 'ja' : language === 'lo' ? 'lo' : 'en';

  const [photosRes, primaryWikiRes, enWikiRes] = await Promise.allSettled([
    fetchNearbyCommonsPhotos(lat, lon, signal),
    fetchNearbyWikipedia(primaryWiki, lat, lon, signal),
    primaryWiki === 'en' ? Promise.resolve([]) : fetchNearbyWikipedia('en', lat, lon, signal),
  ]);

  const photos = photosRes.status === 'fulfilled' ? photosRes.value : [];
  const primaryArticles = primaryWikiRes.status === 'fulfilled' ? primaryWikiRes.value : [];
  const enArticles = enWikiRes.status === 'fulfilled' ? enWikiRes.value : [];

  // Prefer primary language Wikipedia articles, supplement with English Wikipedia up to 3 total
  const mergedArticles: NearbyWikiArticle[] = [...primaryArticles];
  for (const art of enArticles) {
    if (mergedArticles.length >= 3) break;
    if (!mergedArticles.some((a) => Math.abs(a.distanceKm - art.distanceKm) < 0.05 && a.title.toLowerCase() === art.title.toLowerCase())) {
      mergedArticles.push(art);
    }
  }

  const result: NearbyPublicData = {
    photos,
    articles: mergedArticles.slice(0, 3),
  };

  if (!signal?.aborted) {
    cache.set(key, result);
  }
  return result;
}
