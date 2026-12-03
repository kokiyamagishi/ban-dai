import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  ExternalLink,
  Heart,
  Loader2,
  MessageSquarePlus,
  Newspaper,
  Share2,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../i18n';
import {
  getLddRelatedContent,
  LddRelatedContent,
  withUtm,
} from '../services/laoDailyDigest';
import {
  fetchNearbyPublicData,
  NearbyPublicData,
} from '../services/wikimediaGeo';
import { District, Language, PhotoCredit, Province, Village } from '../types';

interface VillageCardProps {
  village: Village;
  province?: Province;
  district?: District;
  language: Language;
  onClose: () => void;
  onOpenAddPost: () => void;
  onToggleLike: (villageId: string, postId: string) => void;
  onShare: (village: Village) => void;
  copied: boolean;
}

interface GalleryItem {
  url: string;
  fallbackUrl?: string;
  caption?: string;
  credit?: PhotoCredit;
  distanceKm?: number;
}

export const VillageCard: React.FC<VillageCardProps> = ({
  village,
  province,
  district,
  language,
  onClose,
  onOpenAddPost,
  onToggleLike,
  onShare,
  copied,
}) => {
  const t = UI_TEXT[language];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [heroError, setHeroError] = useState(false);

  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [nearbyData, setNearbyData] = useState<NearbyPublicData | null>(null);
  const [lddContent, setLddContent] = useState<LddRelatedContent | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setNearbyLoading(true);
    setNearbyData(null);
    setActivePhotoIndex(0);
    setHeroError(false);

    fetchNearbyPublicData(village.coordinates, language, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setNearbyData(res);
          setNearbyLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setNearbyLoading(false);
        }
      });

    getLddRelatedContent(village, province, district)
      .then((res) => {
        if (!controller.signal.aborted) {
          setLddContent(res);
        }
      })
      .catch(() => {
        // ignore feed errors
      });

    return () => controller.abort();
  }, [village, province, district, language]);

  const galleryPhotos = useMemo<GalleryItem[]>(() => {
    const seen = new Set<string>();
    const list: GalleryItem[] = [];

    const pushUnique = (item: GalleryItem) => {
      if (!item.url || seen.has(item.url)) return;
      seen.add(item.url);
      list.push(item);
    };

    const hasCuratedRealHero = Boolean(village.heroCredit);
    if (hasCuratedRealHero) {
      pushUnique({
        url: village.heroImage,
        fallbackUrl: village.heroFallback,
        caption: village.name[language],
        credit: village.heroCredit,
      });
    } else if (nearbyData && nearbyData.photos.length > 0) {
      const firstNearby = nearbyData.photos[0];
      pushUnique({
        url: firstNearby.thumbUrl,
        fallbackUrl: village.heroFallback ?? village.heroImage,
        caption: firstNearby.title,
        credit: firstNearby.credit,
        distanceKm: firstNearby.distanceKm,
      });
    } else {
      pushUnique({
        url: village.heroImage,
        fallbackUrl: village.heroFallback,
        caption: village.name[language],
      });
    }

    (village.publicGallery ?? []).forEach((g) =>
      pushUnique({
        url: g.url,
        fallbackUrl: village.heroFallback,
        caption: g.caption,
        credit: g.credit,
      })
    );

    village.posts.forEach((p) => {
      if (p.photoUrl) {
        pushUnique({ url: p.photoUrl, caption: p.authorName });
      }
    });

    (nearbyData?.photos ?? []).forEach((np) => {
      pushUnique({
        url: np.thumbUrl,
        fallbackUrl: village.heroFallback,
        caption: np.title,
        credit: np.credit,
        distanceKm: np.distanceKm,
      });
    });

    return list;
  }, [village, nearbyData, language]);

  const currentPhoto = galleryPhotos[activePhotoIndex] ?? galleryPhotos[0];
  const displayedHeroSrc =
    heroError && currentPhoto.fallbackUrl ? currentPhoto.fallbackUrl : currentPhoto.url;

  const allTags = useMemo(() => {
    const set = new Set(village.tags);
    village.posts.forEach((p) => p.tags.forEach((tg) => set.add(tg)));
    return Array.from(set);
  }, [village]);

  return (
    <section
      aria-label={village.name[language]}
      className="pointer-events-auto flex max-h-[72dvh] w-full flex-col overflow-hidden rounded-t-lg border border-[#e4e4e0] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] lg:max-h-[calc(100dvh-88px)] lg:w-[416px] lg:rounded-lg"
    >
      {/* Scrollable Editorial Body */}
      <div className="custom-scroll flex-1 overflow-y-auto">
        {/* 1. Unobstructed Real Photograph (No dark gradient overlay, no badges over photo) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f0f0ec]">
          <img
            src={displayedHeroSrc}
            alt={currentPhoto.caption ?? village.name[language]}
            onError={() => setHeroError(true)}
            className="h-full w-full object-cover"
          />

          {/* Quiet utility buttons (solid white with 1px border, no blur) */}
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onShare(village)}
              title={t.shareButton}
              className="flex items-center gap-1 rounded-md border border-[#e4e4e0] bg-white px-2 py-1 text-xs font-medium text-[#18181b] shadow-sm transition hover:bg-[#f7f7f5]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#165B3A]" strokeWidth={1.75} />
                  <span>OK</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={1.5} />
                  <span className="hidden sm:inline">{t.shareButton}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#e4e4e0] bg-white text-[#18181b] shadow-sm transition hover:bg-[#f7f7f5]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Photo Attribution & Thumbnail Strip (Separated below photo) */}
        {(currentPhoto.credit || galleryPhotos.length > 1) && (
          <div className="border-b border-[#e4e4e0] bg-[#f7f7f5] px-4 py-2">
            {currentPhoto.credit && !heroError && (
              <div className="flex items-center justify-between gap-2 text-xs text-[#52525b]">
                <span className="flex min-w-0 items-center gap-1 truncate">
                  <Camera className="h-3.5 w-3.5 shrink-0 text-[#71717a]" strokeWidth={1.5} />
                  <span className="truncate">
                    {t.photoCreditPrefix}: {currentPhoto.credit.author}
                  </span>
                </span>
                <a
                  href={currentPhoto.credit.sourceUrl || 'https://commons.wikimedia.org'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-[#165B3A] hover:underline"
                >
                  {currentPhoto.credit.license}
                </a>
              </div>
            )}

            {galleryPhotos.length > 1 && (
              <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1">
                {galleryPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.url.slice(0, 32)}-${idx}`}
                    type="button"
                    onClick={() => {
                      setHeroError(false);
                      setActivePhotoIndex(idx);
                    }}
                    title={photo.caption ?? t.nearbyPhotosHint}
                    className={`relative h-10 w-14 shrink-0 overflow-hidden rounded border transition ${
                      idx === activePhotoIndex
                        ? 'border-[#165B3A] ring-2 ring-[#165B3A]/25'
                        : 'border-[#d4d4d0] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={photo.url} alt="" className="h-full w-full object-cover" loading="lazy" />
                    {photo.distanceKm !== undefined && (
                      <span className="absolute bottom-0 right-0 bg-[#18181b]/85 px-1 text-[10px] font-medium text-white tabular-nums">
                        {photo.distanceKm}km
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. Primary Village Heading & Metadata (Clean editorial typography) */}
        <div className="border-b border-[#e4e4e0] p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-[#52525b]">
            <span>
              {province?.name[language]} / {district?.name[language]}
            </span>
            {village.isUserCreated && (
              <span className="rounded border border-[#165B3A]/30 bg-[#f0f7f3] px-2 py-0.5 text-xs font-medium text-[#165B3A]">
                {t.newBadge}
              </span>
            )}
          </div>

          <h2 className="mt-1 text-xl font-semibold leading-relaxed text-[#18181b]">
            {village.name[language]}
          </h2>
          <p className="text-sm leading-relaxed text-[#52525b]">
            {language === 'lo'
              ? `${village.name.en} · ${village.name.ja}`
              : language === 'ja'
                ? `${village.name.lo} · ${village.name.en}`
                : `${village.name.lo} · ${village.name.ja}`}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#27272a]">
            {village.description[language]}
          </p>

          {/* Tags & Wikipedia Link */}
          {(allTags.length > 0 || village.wikiUrl) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {allTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#e4e4e0] bg-[#f7f7f5] px-2 py-0.5 text-xs text-[#52525b]"
                >
                  {t.tags[tag]}
                </span>
              ))}
              {village.wikiUrl && (
                <a
                  href={village.wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#165B3A] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t.readOnWikipedia}</span>
                  <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                </a>
              )}
            </div>
          )}

          {/* Fact Metadata Row (Hairline divider, tabular-nums) */}
          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[#e4e4e0] pt-3 text-xs tabular-nums">
            <div>
              <dt className="text-[#71717a]">GPS</dt>
              <dd className="mt-0.5 font-medium text-[#18181b]">
                {village.coordinates[1].toFixed(4)}°N, {village.coordinates[0].toFixed(4)}°E
              </dd>
            </div>
            {!village.isUserCreated && (
              <div>
                <dt className="text-[#71717a]">{t.officialCodeLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#18181b]">{village.id}</dd>
              </div>
            )}
          </dl>

          {village.approxGeo && (
            <p className="mt-2 text-xs text-[#b45309]">{t.approxGeoNotice}</p>
          )}
        </div>

        {/* 3. Lao Daily Digest Related Articles & Practical Guides */}
        {lddContent && (lddContent.articles.length > 0 || lddContent.guides.length > 0) && (
          <div className="border-b border-[#e4e4e0] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#52525b]">
                <Newspaper className="h-3.5 w-3.5 text-[#165B3A]" strokeWidth={1.5} />
                <span>{t.lddSectionTitle}</span>
              </h3>
              <a
                href={withUtm(lddContent.areaTagUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#165B3A] hover:underline"
              >
                <span>{t.lddMoreAreaNews}</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
              </a>
            </div>

            {lddContent.articles.length > 0 && (
              <div className="divide-y divide-[#e4e4e0] border-t border-[#e4e4e0]">
                {lddContent.articles.map((art) => (
                  <a
                    key={art.url}
                    href={withUtm(art.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 transition hover:bg-[#f7f7f5]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium leading-relaxed text-[#18181b] hover:text-[#165B3A]">
                        {art.title}
                      </span>
                      {art.date && (
                        <span className="shrink-0 text-[11px] text-[#71717a] tabular-nums">
                          {art.date}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            )}

            {lddContent.guides.length > 0 && (
              <div className="mt-3 border-t border-[#e4e4e0] pt-3">
                <p className="mb-2 text-xs text-[#71717a]">{t.lddGuidesLabel}</p>
                <div className="flex flex-col gap-2">
                  {lddContent.guides.map((guide) => (
                    <a
                      key={guide.url}
                      href={withUtm(guide.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-md border border-[#e4e4e0] bg-[#f7f7f5] px-3 py-2 text-xs font-medium text-[#18181b] transition hover:border-[#165B3A] hover:text-[#165B3A]"
                    >
                      <span className="truncate">{guide.title[language]}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#71717a]" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. Nearby Public Photos & Wikipedia Articles (Flat hairline-divided section) */}
        <div className="border-b border-[#e4e4e0] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#52525b]">{t.publicMediaTitle}</h3>
            <span className="text-xs text-[#71717a]">Wikimedia / Wikipedia</span>
          </div>

          {nearbyLoading ? (
            <div className="flex items-center gap-2 py-2 text-xs text-[#52525b]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#165B3A]" strokeWidth={1.75} />
              <span>{t.publicMediaLoading}</span>
            </div>
          ) : (
            <div className="space-y-4">
              {nearbyData && nearbyData.articles.length > 0 && (
                <div className="divide-y divide-[#e4e4e0] border-t border-[#e4e4e0]">
                  {nearbyData.articles.map((art) => (
                    <a
                      key={`${art.lang}-${art.pageid}`}
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 py-3 transition hover:bg-[#f7f7f5]"
                    >
                      {art.thumbUrl ? (
                        <img
                          src={art.thumbUrl}
                          alt={art.title}
                          className="h-12 w-12 shrink-0 rounded object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[#e4e4e0] bg-[#f7f7f5] text-[#71717a]">
                          <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-sm font-medium text-[#18181b]">
                            {art.title}
                          </span>
                          <span className="shrink-0 text-xs text-[#71717a] tabular-nums">
                            {art.distanceKm} km · {art.lang.toUpperCase()}
                          </span>
                        </div>
                        {art.extract && (
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52525b]">
                            {art.extract}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}

              {nearbyData && nearbyData.photos.length > 0 ? (
                <div>
                  <p className="mb-2 text-xs text-[#71717a] tabular-nums">
                    Wikimedia Commons ({nearbyData.photos.length}) · {t.nearbyPhotosHint}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {nearbyData.photos.map((np) => {
                      const idxInGallery = galleryPhotos.findIndex((g) => g.url === np.thumbUrl);
                      return (
                        <button
                          key={np.id}
                          type="button"
                          onClick={() => {
                            if (idxInGallery >= 0) {
                              setHeroError(false);
                              setActivePhotoIndex(idxInGallery);
                            }
                          }}
                          title={`${np.title} (${np.credit.author}, ${np.credit.license})`}
                          className="relative h-16 overflow-hidden rounded border border-[#e4e4e0] bg-[#f0f0ec] text-left transition hover:border-[#165B3A]"
                        >
                          <img
                            src={np.thumbUrl}
                            alt={np.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute bottom-0 right-0 bg-[#18181b]/85 px-1.5 py-0.5 text-[10px] font-medium text-white tabular-nums">
                            {np.distanceKm} km
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                (!nearbyData || nearbyData.articles.length === 0) && (
                  <p className="text-xs leading-relaxed text-[#71717a]">{t.publicMediaEmpty}</p>
                )
              )}
            </div>
          )}
        </div>

        {/* 4. Community Notes & Photos (Flat hairline-divided thread, no nested cards) */}
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#52525b] tabular-nums">
              {t.communityPosts} ({village.posts.length})
            </h3>
          </div>

          {village.posts.length === 0 ? (
            <p className="py-2 text-xs leading-relaxed text-[#71717a]">{t.noPostsYet}</p>
          ) : (
            <div className="divide-y divide-[#e4e4e0] border-t border-[#e4e4e0]">
              {village.posts.map((post) => (
                <article key={post.id} className="py-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-medium text-[#18181b]">{post.authorName}</div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-[#71717a] tabular-nums">
                        <span>{t.relations[post.relation]}</span>
                        <span>·</span>
                        <span>{post.createdAt}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleLike(village.id, post.id)}
                      className={`flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium tabular-nums transition ${
                        post.likedByMe
                          ? 'border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]'
                          : 'border-[#e4e4e0] bg-white text-[#52525b] hover:border-[#d4d4d0] hover:text-[#18181b]'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${post.likedByMe ? 'fill-current' : ''}`}
                        strokeWidth={1.5}
                      />
                      <span>{post.likes}</span>
                    </button>
                  </div>

                  {post.photoUrl && (
                    <div className="mt-3 overflow-hidden rounded-md border border-[#e4e4e0]">
                      <img
                        src={post.photoUrl}
                        alt=""
                        className="max-h-48 w-full object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#27272a]">
                    {post.text}
                  </p>

                  {post.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-xs text-[#71717a]">
                          #{t.tags[tag]}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Primary CTA Footer (Solid single-accent button) */}
      <div className="shrink-0 border-t border-[#e4e4e0] bg-white p-4">
        <button
          type="button"
          onClick={onOpenAddPost}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#165B3A] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#11472D]"
        >
          <MessageSquarePlus className="h-4 w-4" strokeWidth={1.75} />
          <span>{t.addPostButton}</span>
        </button>
      </div>
    </section>
  );
};
