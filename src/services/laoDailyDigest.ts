import { District, Language, Province, Village } from '../types';

export interface LddArticle {
  title: string;
  url: string;
  date: string;
  description: string;
}

export interface LddGuideLink {
  title: { ja: string; en: string; lo: string };
  url: string;
}

export interface LddRelatedContent {
  articles: LddArticle[];
  guides: LddGuideLink[];
  areaTagUrl: string;
}

const FEED_URL = 'https://laodailydigest.com/feed.xml';
const UTM_PARAMS = 'utm_source=bandai&utm_medium=village_card';

let cachedFeed: LddArticle[] | null = null;
let pendingFeedPromise: Promise<LddArticle[]> | null = null;

export function withUtm(url: string): string {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}${UTM_PARAMS}`;
}

export function getLddHomeUrl(language: Language): string {
  const base = language === 'en' ? 'https://laodailydigest.com/en' : 'https://laodailydigest.com/';
  return `${base}?utm_source=bandai&utm_medium=header`;
}

function formatPubDate(raw: string): string {
  if (!raw) return '';
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw.slice(0, 10);
  return d.toISOString().slice(0, 10);
}

async function fetchLddFeed(): Promise<LddArticle[]> {
  if (cachedFeed) return cachedFeed;
  if (pendingFeedPromise) return pendingFeedPromise;

  pendingFeedPromise = fetch(FEED_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    })
    .then((xmlText) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xmlText, 'application/xml');
      const items = Array.from(doc.querySelectorAll('item'));
      const parsed: LddArticle[] = items
        .map((item) => {
          const title = (item.querySelector('title')?.textContent ?? '').trim();
          const url = (item.querySelector('link')?.textContent ?? '').trim();
          const pubDate = (item.querySelector('pubDate')?.textContent ?? '').trim();
          const description = (item.querySelector('description')?.textContent ?? '')
            .replace(/<[^>]+>/g, '')
            .replace(/\s+/g, ' ')
            .trim();
          return {
            title,
            url,
            date: formatPubDate(pubDate),
            description: description.slice(0, 140),
          };
        })
        .filter((a) => a.title && a.url);

      cachedFeed = parsed;
      return parsed;
    })
    .catch(() => {
      pendingFeedPromise = null;
      return [];
    });

  return pendingFeedPromise;
}

// Verified regional guides & tag pages from laodailydigest.com/sitemap.xml
const PROVINCE_GUIDES: Record<string, { tagUrl: string; guides: LddGuideLink[]; keywords: string[] }> = {
  '01': {
    tagUrl: 'https://laodailydigest.com/tag/vientiane',
    keywords: ['ビエンチャン', 'タート・ルアン', 'メコン', 'ワットタイ', 'ラーンサーン', 'ノンカムセン', 'Vientiane'],
    guides: [
      {
        title: {
          ja: 'ビエンチャンおすすめレストラン・現地グルメガイド',
          en: 'Vientiane Best Restaurants & Local Dining Guide',
          lo: 'ແນະນຳຮ້ານອາຫານແຊບໃນນະຄອນຫຼວງວຽງຈັນ',
        },
        url: 'https://laodailydigest.com/guide/vientiane-best-restaurants',
      },
      {
        title: {
          ja: 'ラオス配車アプリ・移動ガイド（LOCA / 鉄道）',
          en: 'Laos Transport & Ride-Hailing Guide (LOCA / Rail)',
          lo: 'ຄູ່ມືການເດີນທາງ ແລະ ແອັບເອີ້ນລົດໃນລາວ',
        },
        url: 'https://laodailydigest.com/guide/laos-transport-apps',
      },
    ],
  },
  '06': {
    tagUrl: 'https://laodailydigest.com/tag/luang-prabang',
    keywords: ['ルアンパバーン', 'クアンシー', 'シェントーン', 'ナムカーン', '中国ラオス鉄道', '観光', 'Luang Prabang'],
    guides: [
      {
        title: {
          ja: 'ルアンパバーン完全観光ガイド',
          en: 'Luang Prabang Complete Travel Guide',
          lo: 'ຄູ່ມືທ່ອງທ່ຽວຫຼວງພະບາງ',
        },
        url: 'https://laodailydigest.com/guide/luang-prabang-travel-guide',
      },
      {
        title: {
          ja: '中国ラオス鉄道の予約・乗車ガイド',
          en: 'Laos-China Railway Booking & Travel Guide',
          lo: 'ຄູ່ມືການຂີ່ລົດໄຟລາວ-ຈີນ',
        },
        url: 'https://laodailydigest.com/guide/laos-china-railway',
      },
    ],
  },
  '10': {
    tagUrl: 'https://laodailydigest.com/tag/vang-vieng',
    keywords: ['バンビエン', 'ナムソン', 'ビエンチャン県', '中国ラオス鉄道', '観光', 'Vang Vieng'],
    guides: [
      {
        title: {
          ja: 'ビエンチャン〜ルアンパバーン周遊ガイド',
          en: 'Vientiane to Luang Prabang Travel Guide',
          lo: 'ຄູ່ມືທ່ອງທ່ຽວ ວຽງຈັນ-ວັງວຽງ-ຫຼວງພະບາງ',
        },
        url: 'https://laodailydigest.com/guide/vientiane-luang-prabang-travel',
      },
      {
        title: {
          ja: '中国ラオス鉄道の予約・乗車ガイド',
          en: 'Laos-China Railway Guide',
          lo: 'ຄູ່ມືລົດໄຟລາວ-ຈີນ',
        },
        url: 'https://laodailydigest.com/guide/laos-china-railway',
      },
    ],
  },
  '16': {
    tagUrl: 'https://laodailydigest.com/tag/pakse',
    keywords: ['パークセー', 'チャンパーサック', 'ボラベン', 'シーパンドン', 'メコン', '観光', 'Pakse'],
    guides: [
      {
        title: {
          ja: 'ラオス旅行の予算・物価ガイド',
          en: 'Laos Travel Cost & Budget Guide',
          lo: 'ຄູ່ມືງົບປະມານການທ່ອງທ່ຽວລາວ',
        },
        url: 'https://laodailydigest.com/guide/laos-travel-cost-budget',
      },
      {
        title: {
          ja: 'ラオスの乾季・気候と持ち物ガイド',
          en: 'Laos Weather & Dry Season Packing Guide',
          lo: 'ສະພາບອາກາດ ແລະ ການກຽມຕົວທ່ຽວລາວ',
        },
        url: 'https://laodailydigest.com/guide/laos-weather-packing-dry-season',
      },
    ],
  },
};

const DEFAULT_GUIDES: LddGuideLink[] = [
  {
    title: {
      ja: 'ラオス観光・入国ビザ最新ガイド',
      en: 'Laos Visa & Entry Guide',
      lo: 'ຄູ່ມືວີຊາ ແລະ ການເຂົ້າປະເທດລາວ',
    },
    url: 'https://laodailydigest.com/guide/laos-visa-entry',
  },
  {
    title: {
      ja: '中国ラオス鉄道・国内移動ガイド',
      en: 'Laos-China Railway & Domestic Travel Guide',
      lo: 'ຄູ່ມືລົດໄຟລາວ-ຈີນ ແລະ ການເດີນທາງ',
    },
    url: 'https://laodailydigest.com/guide/laos-china-railway',
  },
];

const PROVINCE_EXTRA_KEYWORDS: Record<string, string[]> = {
  '02': ['ポンサーリー', '茶', '中国ラオス鉄道', '北部'],
  '03': ['ルアンナムター', 'ボテン', '中国ラオス鉄道', '北部'],
  '04': ['ウドムサイ', 'ムアンサイ', '中国ラオス鉄道', '北部'],
  '05': ['ボケオ', 'フアイサーイ', 'メコン', '経済特区'],
  '07': ['フアパン', 'ベトナム', 'サムヌア'],
  '08': ['サイニャブーリー', '象', 'メコン'],
  '09': ['シエンクワーン', 'ジャール平原'],
  '11': ['ボリカムサイ', 'メコン', '国道13号'],
  '12': ['カムムアン', 'ターケーク', 'コンロー'],
  '13': ['サワンナケート', 'メコン', 'タイ', '物流'],
  '14': ['サーラワン', '南部', 'コーヒー'],
  '15': ['セーコーン', '南部'],
  '17': ['アッタプー', '南部', 'ベトナム'],
  '18': ['サイソムブーン', 'プービア'],
};

export async function getLddRelatedContent(
  village: Village,
  province?: Province,
  district?: District
): Promise<LddRelatedContent> {
  const provCfg = PROVINCE_GUIDES[village.provinceId];
  const guides = provCfg?.guides ?? DEFAULT_GUIDES;
  const areaTagUrl = provCfg?.tagUrl ?? 'https://laodailydigest.com/tag/tourism-culture';

  const feed = await fetchLddFeed();
  if (feed.length === 0) {
    return { articles: [], guides, areaTagUrl };
  }

  const keywords = new Set<string>([
    ...(provCfg?.keywords ?? []),
    ...(PROVINCE_EXTRA_KEYWORDS[village.provinceId] ?? []),
  ]);

  if (province?.name.ja) {
    keywords.add(province.name.ja.replace(/[県首都]/g, ''));
  }
  if (district?.name.en && district.name.en.length >= 4) {
    keywords.add(district.name.en);
  }
  if (village.tags.includes('food')) keywords.add('ラープ');
  if (village.tags.includes('nature') || village.tags.includes('river')) {
    keywords.add('メコン');
    keywords.add('観光');
  }

  const kwList = Array.from(keywords).filter((k) => k.length >= 2);

  const scored = feed
    .map((art) => {
      const hay = `${art.title} ${art.description}`.toLowerCase();
      let score = 0;
      for (const kw of kwList) {
        if (hay.includes(kw.toLowerCase())) score += 2;
      }
      // Subtle boost for tourism / culture / dining stories relevant to village explorers
      if (/観光|滝|ラープ|鉄道|ホテル|メコン|グルメ|遺産/.test(art.title)) {
        score += 1;
      }
      return { art, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const selected =
    scored.length > 0 ? scored.slice(0, 3).map((s) => s.art) : feed.slice(0, 2);

  return {
    articles: selected,
    guides,
    areaTagUrl,
  };
}
