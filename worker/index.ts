const VALID_RELATIONS = new Set(['native', 'resident', 'family', 'visitor']);
const VALID_TAGS = new Set([
  'nature',
  'food',
  'craft',
  'temple',
  'river',
  'coffee',
  'festival',
  'mountain',
]);

const MAX_PHOTO_LENGTH = 260_000; // ~190 KB binary max (client auto-compresses to <= 105 KB WebP/JPEG)
const MAX_BODY_BYTES = 350_000;

interface PostRow {
  id: string;
  village_id: string;
  author_name: string;
  relation: string;
  text: string;
  photo_data: string | null;
  tags_json: string;
  created_at: string;
}

interface CustomVillageRow {
  id: string;
  province_id: string;
  district_id: string;
  name_lo: string;
  name_en: string;
  name_ja: string;
  lng: number;
  lat: number;
  tagline_lo: string;
  tagline_en: string;
  tagline_ja: string;
  description_lo: string;
  description_en: string;
  description_ja: string;
  tags_json: string;
  hero_image: string;
  created_at: string;
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function errorResponse(message: string, status = 400): Response {
  return jsonResponse({ ok: false, error: message }, status);
}

function logEvent(level: 'info' | 'error', event: string, extra?: Record<string, unknown>): void {
  const payload = JSON.stringify({ level, event, ts: new Date().toISOString(), ...extra });
  if (level === 'error') {
    console.error(payload);
  } else {
    console.log(payload);
  }
}

async function ensureSchema(db: D1Database): Promise<void> {
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS village_posts (
        id TEXT PRIMARY KEY,
        village_id TEXT NOT NULL,
        author_name TEXT NOT NULL,
        relation TEXT NOT NULL DEFAULT 'visitor',
        text TEXT NOT NULL,
        photo_data TEXT,
        tags_json TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE INDEX IF NOT EXISTS idx_village_posts_village_created
       ON village_posts(village_id, created_at DESC)`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS post_likes (
        post_id TEXT NOT NULL,
        client_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (post_id, client_id)
      )`
    ),
    db.prepare(
      `CREATE INDEX IF NOT EXISTS idx_post_likes_post_id
       ON post_likes(post_id)`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS custom_villages (
        id TEXT PRIMARY KEY,
        province_id TEXT NOT NULL,
        district_id TEXT NOT NULL,
        name_lo TEXT NOT NULL,
        name_en TEXT NOT NULL,
        name_ja TEXT NOT NULL,
        lng REAL NOT NULL,
        lat REAL NOT NULL,
        tagline_lo TEXT NOT NULL,
        tagline_en TEXT NOT NULL,
        tagline_ja TEXT NOT NULL,
        description_lo TEXT NOT NULL,
        description_en TEXT NOT NULL,
        description_ja TEXT NOT NULL,
        tags_json TEXT NOT NULL DEFAULT '[]',
        hero_image TEXT NOT NULL,
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE INDEX IF NOT EXISTS idx_custom_villages_created
       ON custom_villages(created_at DESC)`
    ),
  ]);
}

function safeParseTags(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((t): t is string => typeof t === 'string' && VALID_TAGS.has(t));
  } catch {
    return [];
  }
}

function sanitizePhoto(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (trimmed.length > MAX_PHOTO_LENGTH) {
    throw new Error('Photo size exceeds limit (~380KB)');
  }
  const allowedPrefix =
    trimmed.startsWith('data:image/jpeg;base64,') ||
    trimmed.startsWith('data:image/png;base64,') ||
    trimmed.startsWith('data:image/webp;base64,') ||
    trimmed.startsWith('data:image/svg+xml;charset=UTF-8,');
  if (!allowedPrefix) {
    throw new Error('Unsupported photo format');
  }
  return trimmed;
}

async function readJsonBody<T>(request: Request): Promise<T> {
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (contentLength > MAX_BODY_BYTES) {
    throw new Error('Request payload too large');
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    throw new Error('Request payload too large');
  }
  return JSON.parse(text) as T;
}

function formatCustomVillage(row: CustomVillageRow) {
  return {
    id: row.id,
    provinceId: row.province_id,
    districtId: row.district_id,
    name: { lo: row.name_lo, en: row.name_en, ja: row.name_ja },
    coordinates: [row.lng, row.lat] as [number, number],
    tagline: { lo: row.tagline_lo, en: row.tagline_en, ja: row.tagline_ja },
    description: { lo: row.description_lo, en: row.description_en, ja: row.description_ja },
    tags: safeParseTags(row.tags_json),
    heroImage: row.hero_image,
    isUserCreated: true,
    posts: [],
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Non-API routes fall through to static SPA assets
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    const db = env.DB;

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({ ok: true, dbConfigured: Boolean(db) });
    }

    if (!db) {
      return jsonResponse({ ok: false, dbConfigured: false, error: 'D1 binding not configured' }, 503);
    }

    try {
      await ensureSchema(db);

      // 1. GET /api/bootstrap?clientId=...
      if (url.pathname === '/api/bootstrap' && request.method === 'GET') {
        const clientId = (url.searchParams.get('clientId') ?? '').trim().slice(0, 64);

        const [customRes, countsRes, likesRes, myLikesRes] = await Promise.all([
          db.prepare('SELECT * FROM custom_villages ORDER BY created_at DESC LIMIT 500').all<CustomVillageRow>(),
          db.prepare('SELECT village_id, COUNT(*) AS cnt FROM village_posts GROUP BY village_id').all<{ village_id: string; cnt: number }>(),
          db.prepare('SELECT post_id, COUNT(*) AS cnt FROM post_likes GROUP BY post_id').all<{ post_id: string; cnt: number }>(),
          clientId
            ? db.prepare('SELECT post_id FROM post_likes WHERE client_id = ?').bind(clientId).all<{ post_id: string }>()
            : Promise.resolve({ results: [] as { post_id: string }[] }),
        ]);

        const postCounts: Record<string, number> = {};
        let totalPosts = 0;
        for (const row of countsRes.results ?? []) {
          postCounts[row.village_id] = Number(row.cnt);
          totalPosts += Number(row.cnt);
        }

        const likeCounts: Record<string, number> = {};
        for (const row of likesRes.results ?? []) {
          likeCounts[row.post_id] = Number(row.cnt);
        }

        const likedPostIds = (myLikesRes.results ?? []).map((r) => r.post_id);
        const customVillages = (customRes.results ?? []).map(formatCustomVillage);

        return jsonResponse({
          ok: true,
          dbConfigured: true,
          customVillages,
          postCounts,
          totalPosts,
          likeCounts,
          likedPostIds,
        });
      }

      // 2. GET or POST /api/villages/:villageId/posts
      const villagePostsMatch = url.pathname.match(/^\/api\/villages\/([^/]+)\/posts$/);
      if (villagePostsMatch) {
        const villageId = decodeURIComponent(villagePostsMatch[1]).trim().slice(0, 64);
        if (!villageId) return errorResponse('Invalid villageId', 400);

        if (request.method === 'GET') {
          const clientId = (url.searchParams.get('clientId') ?? '').trim().slice(0, 64);
          const postsRes = await db
            .prepare(
              'SELECT id, village_id, author_name, relation, text, photo_data, tags_json, created_at FROM village_posts WHERE village_id = ? ORDER BY created_at DESC LIMIT 100'
            )
            .bind(villageId)
            .all<PostRow>();

          const rows = postsRes.results ?? [];
          const postIds = rows.map((r) => r.id);

          const likeCountMap: Record<string, number> = {};
          const likedByMeSet = new Set<string>();

          if (postIds.length > 0) {
            const placeholders = postIds.map(() => '?').join(',');
            const [lcRes, myRes] = await Promise.all([
              db
                .prepare(`SELECT post_id, COUNT(*) AS cnt FROM post_likes WHERE post_id IN (${placeholders}) GROUP BY post_id`)
                .bind(...postIds)
                .all<{ post_id: string; cnt: number }>(),
              clientId
                ? db
                    .prepare(`SELECT post_id FROM post_likes WHERE client_id = ? AND post_id IN (${placeholders})`)
                    .bind(clientId, ...postIds)
                    .all<{ post_id: string }>()
                : Promise.resolve({ results: [] as { post_id: string }[] }),
            ]);

            for (const r of lcRes.results ?? []) likeCountMap[r.post_id] = Number(r.cnt);
            for (const r of myRes.results ?? []) likedByMeSet.add(r.post_id);
          }

          const posts = rows.map((r) => ({
            id: r.id,
            authorName: r.author_name,
            relation: VALID_RELATIONS.has(r.relation) ? r.relation : 'visitor',
            text: r.text,
            photoUrl: r.photo_data ?? undefined,
            tags: safeParseTags(r.tags_json),
            likes: likeCountMap[r.id] ?? 0,
            likedByMe: likedByMeSet.has(r.id),
            createdAt: r.created_at.slice(0, 10),
          }));

          return jsonResponse({ ok: true, villageId, posts });
        }

        if (request.method === 'POST') {
          const body = await readJsonBody<{
            authorName?: string;
            relation?: string;
            text?: string;
            photoUrl?: string;
            tags?: string[];
            clientId?: string;
          }>(request);

          const text = (body.text ?? '').trim();
          if (!text || text.length > 2000) {
            return errorResponse('Story text is required (max 2000 chars)', 400);
          }

          const authorName = (body.authorName ?? '').trim().slice(0, 60) || 'Anonymous';
          const relation = VALID_RELATIONS.has(body.relation ?? '')
            ? String(body.relation)
            : 'visitor';
          const tags = Array.isArray(body.tags)
            ? body.tags.filter((t): t is string => typeof t === 'string' && VALID_TAGS.has(t)).slice(0, 8)
            : [];
          const photoData = sanitizePhoto(body.photoUrl);
          const id = `post-${crypto.randomUUID()}`;
          const createdAt = new Date().toISOString();
          const clientId = (body.clientId ?? '').trim().slice(0, 64);

          await db
            .prepare(
              `INSERT INTO village_posts (id, village_id, author_name, relation, text, photo_data, tags_json, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
            )
            .bind(id, villageId, authorName, relation, text, photoData, JSON.stringify(tags), createdAt)
            .run();

          let likes = 0;
          let likedByMe = false;
          if (clientId) {
            await db
              .prepare('INSERT OR IGNORE INTO post_likes (post_id, client_id, created_at) VALUES (?, ?, ?)')
              .bind(id, clientId, createdAt)
              .run();
            likes = 1;
            likedByMe = true;
          }

          logEvent('info', 'village_post_created', { villageId, postId: id, hasPhoto: Boolean(photoData) });

          return jsonResponse(
            {
              ok: true,
              post: {
                id,
                authorName,
                relation,
                text,
                photoUrl: photoData ?? undefined,
                tags,
                likes,
                likedByMe,
                createdAt: createdAt.slice(0, 10),
              },
            },
            201
          );
        }
      }

      // 3. POST /api/posts/:postId/like
      const likeMatch = url.pathname.match(/^\/api\/posts\/([^/]+)\/like$/);
      if (likeMatch && request.method === 'POST') {
        const postId = decodeURIComponent(likeMatch[1]).trim().slice(0, 80);
        const body = await readJsonBody<{ clientId?: string }>(request);
        const clientId = (body.clientId ?? '').trim().slice(0, 64);
        if (!postId || !clientId) {
          return errorResponse('postId and clientId are required', 400);
        }

        const existing = await db
          .prepare('SELECT 1 AS hit FROM post_likes WHERE post_id = ? AND client_id = ?')
          .bind(postId, clientId)
          .first<{ hit: number }>();

        let liked: boolean;
        if (existing) {
          await db
            .prepare('DELETE FROM post_likes WHERE post_id = ? AND client_id = ?')
            .bind(postId, clientId)
            .run();
          liked = false;
        } else {
          await db
            .prepare('INSERT OR IGNORE INTO post_likes (post_id, client_id, created_at) VALUES (?, ?, ?)')
            .bind(postId, clientId, new Date().toISOString())
            .run();
          liked = true;
        }

        const cntRow = await db
          .prepare('SELECT COUNT(*) AS cnt FROM post_likes WHERE post_id = ?')
          .bind(postId)
          .first<{ cnt: number }>();

        return jsonResponse({
          ok: true,
          postId,
          liked,
          likeCount: Number(cntRow?.cnt ?? 0),
        });
      }

      // 4. POST /api/villages (Register a missing village)
      if (url.pathname === '/api/villages' && request.method === 'POST') {
        const body = await readJsonBody<{
          provinceId?: string;
          districtId?: string;
          name?: { lo?: string; en?: string; ja?: string };
          coordinates?: [number, number];
          tagline?: { lo?: string; en?: string; ja?: string };
          description?: { lo?: string; en?: string; ja?: string };
          tags?: string[];
          heroImage?: string;
        }>(request);

        const provinceId = (body.provinceId ?? '').trim().slice(0, 16);
        const districtId = (body.districtId ?? '').trim().slice(0, 16);
        const coords = body.coordinates;
        if (
          !provinceId ||
          !Array.isArray(coords) ||
          coords.length !== 2 ||
          typeof coords[0] !== 'number' ||
          typeof coords[1] !== 'number' ||
          coords[1] < 13.5 ||
          coords[1] > 22.8 ||
          coords[0] < 99.8 ||
          coords[0] > 108.0
        ) {
          return errorResponse('Valid Laos province and coordinates are required', 400);
        }

        const nameEn = (body.name?.en ?? '').trim().slice(0, 100);
        const nameLo = (body.name?.lo ?? '').trim().slice(0, 100);
        const nameJa = (body.name?.ja ?? '').trim().slice(0, 100);
        const fallbackName = nameEn || nameLo || nameJa;
        if (!fallbackName) {
          return errorResponse('At least one village name is required', 400);
        }

        const tags = Array.isArray(body.tags)
          ? body.tags.filter((t): t is string => typeof t === 'string' && VALID_TAGS.has(t)).slice(0, 8)
          : [];
        const heroImage = sanitizePhoto(body.heroImage) ?? '';
        const id = `ban-user-${crypto.randomUUID().slice(0, 12)}`;
        const createdAt = new Date().toISOString();

        const row: CustomVillageRow = {
          id,
          province_id: provinceId,
          district_id: districtId,
          name_lo: nameLo || fallbackName,
          name_en: nameEn || fallbackName,
          name_ja: nameJa || fallbackName,
          lng: Number(coords[0].toFixed(5)),
          lat: Number(coords[1].toFixed(5)),
          tagline_lo: (body.tagline?.lo ?? 'ບ້ານທີ່ເພີ່ມໂດຍຜູ້ໃຊ້').trim().slice(0, 200),
          tagline_en: (body.tagline?.en ?? 'User-registered village in Laos').trim().slice(0, 200),
          tagline_ja: (body.tagline?.ja ?? '地図に追加されたラオスの村').trim().slice(0, 200),
          description_lo: (body.description?.lo ?? 'ສາມາດເພີ່ມຂໍ້ມູນ ແລະ ຮູບພາບຂອງບ້ານນີ້ໄດ້.').trim().slice(0, 1200),
          description_en: (body.description?.en ?? 'Add local notes and photos for this village.').trim().slice(0, 1200),
          description_ja: (body.description?.ja ?? 'この村の写真や特徴を記録できます。').trim().slice(0, 1200),
          tags_json: JSON.stringify(tags),
          hero_image: heroImage,
          created_at: createdAt,
        };

        await db
          .prepare(
            `INSERT INTO custom_villages (
              id, province_id, district_id, name_lo, name_en, name_ja, lng, lat,
              tagline_lo, tagline_en, tagline_ja, description_lo, description_en, description_ja,
              tags_json, hero_image, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            row.id,
            row.province_id,
            row.district_id,
            row.name_lo,
            row.name_en,
            row.name_ja,
            row.lng,
            row.lat,
            row.tagline_lo,
            row.tagline_en,
            row.tagline_ja,
            row.description_lo,
            row.description_en,
            row.description_ja,
            row.tags_json,
            row.hero_image,
            row.created_at
          )
          .run();

        logEvent('info', 'custom_village_created', { villageId: id, provinceId });

        return jsonResponse({ ok: true, village: formatCustomVillage(row) }, 201);
      }

      return errorResponse('Not found', 404);
    } catch (err) {
      logEvent('error', 'api_error', {
        path: url.pathname,
        method: request.method,
        message: err instanceof Error ? err.message : String(err),
      });
      return errorResponse(err instanceof Error ? err.message : 'Internal server error', 500);
    }
  },
} satisfies ExportedHandler<Env>;
