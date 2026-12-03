import { Village, VillagePost } from '../types';

const CLIENT_ID_KEY = 'ban-dai-client-id-v1';

export function getClientId(): string {
  try {
    const existing = localStorage.getItem(CLIENT_ID_KEY);
    if (existing) return existing;
    const next =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `cid-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
    localStorage.setItem(CLIENT_ID_KEY, next);
    return next;
  } catch {
    return `cid-ephemeral-${Date.now()}`;
  }
}

export interface CloudBootstrapResult {
  enabled: boolean;
  customVillages: Village[];
  postCounts: Record<string, number>;
  totalPosts: number;
  likeCounts: Record<string, number>;
  likedPostIds: string[];
}

export async function fetchCloudBootstrap(): Promise<CloudBootstrapResult> {
  try {
    const clientId = encodeURIComponent(getClientId());
    const res = await fetch(`/api/bootstrap?clientId=${clientId}`, {
      headers: { accept: 'application/json' },
    });
    if (!res.ok) {
      return {
        enabled: false,
        customVillages: [],
        postCounts: {},
        totalPosts: 0,
        likeCounts: {},
        likedPostIds: [],
      };
    }
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        enabled: false,
        customVillages: [],
        postCounts: {},
        totalPosts: 0,
        likeCounts: {},
        likedPostIds: [],
      };
    }
    const data = await res.json();
    if (!data?.ok || !data?.dbConfigured) {
      return {
        enabled: false,
        customVillages: [],
        postCounts: {},
        totalPosts: 0,
        likeCounts: {},
        likedPostIds: [],
      };
    }
    return {
      enabled: true,
      customVillages: Array.isArray(data.customVillages) ? data.customVillages : [],
      postCounts: data.postCounts ?? {},
      totalPosts: Number(data.totalPosts ?? 0),
      likeCounts: data.likeCounts ?? {},
      likedPostIds: Array.isArray(data.likedPostIds) ? data.likedPostIds : [],
    };
  } catch {
    return {
      enabled: false,
      customVillages: [],
      postCounts: {},
      totalPosts: 0,
      likeCounts: {},
      likedPostIds: [],
    };
  }
}

export async function fetchCloudVillagePosts(villageId: string): Promise<VillagePost[] | null> {
  try {
    const clientId = encodeURIComponent(getClientId());
    const res = await fetch(
      `/api/villages/${encodeURIComponent(villageId)}/posts?clientId=${clientId}`,
      { headers: { accept: 'application/json' } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.ok && Array.isArray(data.posts) ? (data.posts as VillagePost[]) : null;
  } catch {
    return null;
  }
}

export async function createCloudPost(
  villageId: string,
  post: Omit<VillagePost, 'id' | 'likes' | 'createdAt'>
): Promise<VillagePost> {
  const res = await fetch(`/api/villages/${encodeURIComponent(villageId)}/posts`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      ...post,
      clientId: getClientId(),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.post) {
    throw new Error(data?.error || `Failed to save post (${res.status})`);
  }
  return data.post as VillagePost;
}

export async function toggleCloudLike(
  postId: string
): Promise<{ liked: boolean; likeCount: number }> {
  const res = await fetch(`/api/posts/${encodeURIComponent(postId)}/like`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ clientId: getClientId() }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `Failed to toggle like (${res.status})`);
  }
  return { liked: Boolean(data.liked), likeCount: Number(data.likeCount ?? 0) };
}

export async function createCloudVillage(village: Village): Promise<Village> {
  const res = await fetch('/api/villages', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      provinceId: village.provinceId,
      districtId: village.districtId,
      name: village.name,
      coordinates: village.coordinates,
      tagline: village.tagline,
      description: village.description,
      tags: village.tags,
      heroImage: village.heroImage,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.village) {
    throw new Error(data?.error || `Failed to register village (${res.status})`);
  }
  return data.village as Village;
}
