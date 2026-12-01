import { District, LaosDatasetMeta, Province, Village, VillagePost } from '../types';
import { CURATED_OVERRIDES } from './curatedOverrides';
import { getPresetPhotoById } from './presetPhotos';

export const LAOS_CENTER: [number, number] = [103.55, 18.25];
export const LAOS_DEFAULT_ZOOM = 5.6;

interface RawProvince {
  id: string;
  lo: string;
  en: string;
  ja: string;
  center: [number, number];
  zoom: number;
  region: 'north' | 'central' | 'south';
}

interface RawDistrict {
  id: string;
  p: string;
  lo: string;
  en: string;
  ja: string;
  center: [number, number];
  zoom: number;
}

// Tuple: [vil_code, prov_code, dist_code, name_lo, name_en, lng, lat, approxFlag]
type RawVillageTuple = [string, string, string, string, string, number, number, 0 | 1];

interface RawDatasetPayload {
  meta: LaosDatasetMeta;
  provinces: RawProvince[];
  districts: RawDistrict[];
  villages: RawVillageTuple[];
}

export interface LoadedLaosDataset {
  meta: LaosDatasetMeta;
  provinces: Province[];
  districts: District[];
  villages: Village[];
}

export interface SavedUserOverlay {
  postsByVillage: Record<string, VillagePost[]>;
  likedPostIds: Record<string, boolean>;
  customVillages: Village[];
}

const OVERLAY_STORAGE_KEY = 'ban-dai-user-overlay-v2';

export function loadUserOverlay(): SavedUserOverlay {
  try {
    const raw = localStorage.getItem(OVERLAY_STORAGE_KEY);
    if (!raw) return { postsByVillage: {}, likedPostIds: {}, customVillages: [] };
    const parsed = JSON.parse(raw) as Partial<SavedUserOverlay>;
    return {
      postsByVillage: parsed.postsByVillage ?? {},
      likedPostIds: parsed.likedPostIds ?? {},
      customVillages: Array.isArray(parsed.customVillages) ? parsed.customVillages : [],
    };
  } catch {
    return { postsByVillage: {}, likedPostIds: {}, customVillages: [] };
  }
}

export function saveUserOverlay(overlay: SavedUserOverlay): void {
  try {
    localStorage.setItem(OVERLAY_STORAGE_KEY, JSON.stringify(overlay));
  } catch {
    // ignore storage quota errors
  }
}

function defaultHeroForRegion(region: 'north' | 'central' | 'south', code: string): string {
  const hash = code.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  if (region === 'north') {
    const opts = ['karst-valley', 'waterfall-forest', 'lao-weaving', 'golden-temple'];
    return getPresetPhotoById(opts[hash % opts.length]);
  }
  if (region === 'south') {
    const opts = ['coffee-plateau', 'mekong-sunset', 'waterfall-forest', 'golden-temple'];
    return getPresetPhotoById(opts[hash % opts.length]);
  }
  const opts = ['mekong-sunset', 'golden-temple', 'karst-valley', 'lao-weaving'];
  return getPresetPhotoById(opts[hash % opts.length]);
}

export async function fetchLaosDataset(): Promise<LoadedLaosDataset> {
  const res = await fetch('/data/laos-villages.json');
  if (!res.ok) {
    throw new Error(`Failed to load Laos village dataset (${res.status})`);
  }
  const raw = (await res.json()) as RawDatasetPayload;
  const overlay = loadUserOverlay();

  const provinces: Province[] = raw.provinces.map((p) => ({
    id: p.id,
    name: { lo: p.lo, en: p.en, ja: p.ja },
    center: p.center,
    zoom: p.zoom,
    region: p.region,
  }));

  const provMap = new Map(provinces.map((p) => [p.id, p]));

  const districts: District[] = raw.districts.map((d) => ({
    id: d.id,
    provinceId: d.p,
    name: { lo: d.lo, en: d.en, ja: d.ja },
    center: d.center,
    zoom: d.zoom,
  }));

  const distMap = new Map(districts.map((d) => [d.id, d]));

  const villages: Village[] = raw.villages.map((tuple) => {
    const [id, provinceId, districtId, lo, en, lng, lat, approxFlag] = tuple;
    const prov = provMap.get(provinceId);
    const dist = distMap.get(districtId);
    const curated = CURATED_OVERRIDES[id];
    const userPosts = overlay.postsByVillage[id] ?? [];

    const basePosts = (curated?.posts ?? []).map((p) => ({
      ...p,
      likedByMe: Boolean(overlay.likedPostIds[p.id]),
      likes: p.likes + (overlay.likedPostIds[p.id] ? 1 : 0),
    }));

    const mergedPosts = [...userPosts, ...basePosts];

    const provJa = prov?.name.ja ?? '';
    const distJa = dist?.name.ja ?? '';
    const provLo = prov?.name.lo ?? '';
    const distLo = dist?.name.lo ?? '';
    const provEn = prov?.name.en ?? '';
    const distEn = dist?.name.en ?? '';

    const fallbackHero =
      curated?.heroFallback ?? defaultHeroForRegion(prov?.region ?? 'central', id);

    return {
      id,
      provinceId,
      districtId,
      name: {
        lo,
        en,
        ja: curated?.nameJa ?? en,
      },
      coordinates: [lng, lat],
      approxGeo: approxFlag === 1,
      tagline: curated?.tagline ?? {
        lo: `${distLo}, ${provLo}`,
        en: `Village in ${distEn}, ${provEn}`,
        ja: `${provJa}・${distJa}にある村`,
      },
      description: curated?.description ?? {
        lo: `${lo} ຕັ້ງຢູ່ໃນ ${distLo}, ${provLo}. ທຸກຄົນສາມາດຮ່ວມກັນຂຽນເລື່ອງລາວ, ຈຸດເດັ່ນ ແລະ ອັບໂຫຼດຮູບພາບຂອງບ້ານນີ້ໄດ້ເລີຍ!`,
        en: `${en} (${lo}) is a village in ${distEn} District, ${provEn}. Know this village? Add photos, local food tips, and stories so everyone can discover it!`,
        ja: `${lo}（${en}）は${provJa}・${distJa}に位置する村です。この村の風景、名物、お祭り、思い出など、ぜひ最初の情報を書き込んでみんなで村図鑑を育てましょう！`,
      },
      tags: curated?.tags ?? [],
      heroImage: curated?.heroImage ?? fallbackHero,
      heroFallback: fallbackHero,
      heroCredit: curated?.heroCredit,
      wikiUrl: curated?.wikiUrl,
      publicGallery: curated?.publicGallery,
      featured: curated?.featured ?? false,
      posts: mergedPosts,
    };
  });

  // Prepend any user-created custom villages
  const customWithPosts = overlay.customVillages.map((cv) => ({
    ...cv,
    posts: [...(overlay.postsByVillage[cv.id] ?? []), ...(cv.posts ?? [])],
  }));

  return {
    meta: raw.meta,
    provinces,
    districts,
    villages: [...customWithPosts, ...villages],
  };
}
