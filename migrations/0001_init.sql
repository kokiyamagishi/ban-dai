-- Ban Dai? (ບ້ານໃດ?) Cloudflare D1 Schema
-- Shared community village posts, photos, likes, and user-registered villages

CREATE TABLE IF NOT EXISTS village_posts (
  id TEXT PRIMARY KEY,
  village_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  relation TEXT NOT NULL DEFAULT 'visitor',
  text TEXT NOT NULL,
  photo_data TEXT,
  tags_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_village_posts_village_created
  ON village_posts(village_id, created_at DESC);

CREATE TABLE IF NOT EXISTS post_likes (
  post_id TEXT NOT NULL,
  client_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (post_id, client_id)
);

CREATE INDEX IF NOT EXISTS idx_post_likes_post_id
  ON post_likes(post_id);

CREATE TABLE IF NOT EXISTS custom_villages (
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
);

CREATE INDEX IF NOT EXISTS idx_custom_villages_created
  ON custom_villages(created_at DESC);
