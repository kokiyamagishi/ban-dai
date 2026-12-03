export type Language = 'ja' | 'lo' | 'en';

export interface LocalizedText {
  lo: string;
  en: string;
  ja: string;
}

export type VillageTag =
  | 'nature'
  | 'food'
  | 'craft'
  | 'temple'
  | 'river'
  | 'coffee'
  | 'festival'
  | 'mountain';

export type AuthorRelation = 'native' | 'resident' | 'visitor' | 'family';

export interface PhotoCredit {
  author: string;
  license: string;
  sourceUrl?: string;
}

export interface PublicGalleryPhoto {
  url: string;
  caption?: string;
  credit?: PhotoCredit;
}

export interface VillagePost {
  id: string;
  authorName: string;
  relation: AuthorRelation;
  text: string;
  photoUrl?: string;
  tags: VillageTag[];
  likes: number;
  likedByMe?: boolean;
  createdAt: string;
}

export interface Province {
  id: string;
  name: LocalizedText;
  center: [number, number];
  zoom: number;
  region: 'north' | 'central' | 'south';
}

export interface District {
  id: string;
  provinceId: string;
  name: LocalizedText;
  center: [number, number];
  zoom: number;
}

export interface Village {
  id: string; // official 7-digit village code (e.g., "0103014") or custom id
  provinceId: string;
  districtId: string;
  name: LocalizedText;
  coordinates: [number, number]; // [lng, lat]
  approxGeo?: boolean;
  tagline: LocalizedText;
  description: LocalizedText;
  tags: VillageTag[];
  heroImage: string;
  heroFallback?: string;
  heroCredit?: PhotoCredit;
  wikiUrl?: string;
  publicGallery?: PublicGalleryPhoto[];
  featured?: boolean;
  isUserCreated?: boolean;
  remotePostCount?: number;
  posts: VillagePost[];
}

export interface LaosDatasetMeta {
  source: string;
  totalProvinces: number;
  totalDistricts: number;
  totalVillages: number;
  exactGeoCount: number;
  approxGeoCount: number;
}
