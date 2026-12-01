import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  ExternalLink,
  Globe2,
  Heart,
  Loader2,
  MapPin,
  MessageSquarePlus,
  Share2,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../i18n';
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

  // Live-fetch nearby Wikimedia Commons photos & Wikipedia articles for ANY of the 8,509 villages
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

    return () => controller.abort();
  }, [village.id, village.coordinates, language]);

  // Combine curated real photos + user-posted photos + live nearby Wikimedia Commons photos
  const galleryPhotos = useMemo<GalleryItem[]>(() => {
    const seen = new Set<string>();
    const list: GalleryItem[] = [];

    const pushUnique = (item: GalleryItem) => {
      if (!item.url || seen.has(item.url)) return;
      seen.add(item.url);
      list.push(item);
    };

    // If this village does NOT have a curated real hero photo yet, promote the closest live nearby real photo to the hero!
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

    // Additional curated gallery photos
    (village.publicGallery ?? []).forEach((g) =>
      pushUnique({
        url: g.url,
        fallbackUrl: village.heroFallback,
        caption: g.caption,
        credit: g.credit,
      })
    );

    // User-submitted photos from community posts
    village.posts.forEach((p) => {
      if (p.photoUrl) {
        pushUnique({ url: p.photoUrl, caption: p.authorName });
      }
    });

    // Live nearby Wikimedia Commons photos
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
      className="pointer-events-auto flex max-h-[70dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#14532d]/15 bg-[#faf8f3]/97 shadow-2xl backdrop-blur-xl lg:max-h-[calc(100dvh-100px)] lg:w-[412px] lg:rounded-2xl"
    >
      {/* Hero Banner Photo */}
      <div className="relative h-48 shrink-0 overflow-hidden bg-[#14532d] sm:h-52">
        <img
          src={displayedHeroSrc}
          alt={currentPhoto.caption ?? village.name[language]}
          onError={() => setHeroError(true)}
          className="h-full w-full object-cover transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102116]/92 via-[#102116]/25 to-black/20" />

        {/* Top badge: "あなたの村はこんな村です" */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-[#eab308] px-3 py-1 text-[11px] font-extrabold text-[#1c241e] shadow-md">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t.yourVillageBanner}</span>
        </div>

        {/* Close & Share buttons */}
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShare(village)}
            title={t.shareButton}
            className="flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-black/70"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#86efac]" />
                <span>OK</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.shareButton}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/75"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Village Title overlay */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#fde68a]">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>{province?.name[language]}</span>
            <span>›</span>
            <span>{district?.name[language]}</span>
            {village.isUserCreated && (
              <span className="ml-1 rounded-full bg-[#d9822b] px-2 py-0.5 text-[10px] font-bold text-white">
                {t.newBadge}
              </span>
            )}
          </div>
          <h2 className="text-xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
            {village.name[language]}
          </h2>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <p className="truncate text-xs font-medium text-white/85">
              {language === 'lo'
                ? `${village.name.en} · ${village.name.ja}`
                : language === 'ja'
                  ? `${village.name.lo} · ${village.name.en}`
                  : `${village.name.lo} · ${village.name.ja}`}
            </p>
            {currentPhoto.credit && !heroError && (
              <a
                href={currentPhoto.credit.sourceUrl || 'https://commons.wikimedia.org'}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-black/50 px-2 py-0.5 text-[9px] font-medium text-white/90 backdrop-blur-xs transition hover:bg-black/75"
                title={`${currentPhoto.credit.author} (${currentPhoto.credit.license})`}
              >
                📷 {currentPhoto.credit.author.slice(0, 18)} · {currentPhoto.credit.license}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Photo Strip (curated + user + live nearby Wikimedia photos) */}
      {galleryPhotos.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[#14532d]/10 bg-white/80 px-4 py-2">
          <Camera className="h-3.5 w-3.5 shrink-0 text-[#14532d]/60" />
          {galleryPhotos.map((photo, idx) => (
            <button
              key={`${photo.url.slice(0, 32)}-${idx}`}
              type="button"
              onClick={() => {
                setHeroError(false);
                setActivePhotoIndex(idx);
              }}
              title={photo.caption ?? t.nearbyPhotosHint}
              className={`relative h-11 w-15 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                idx === activePhotoIndex
                  ? 'border-[#d9822b] ring-2 ring-[#d9822b]/30'
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img src={photo.url} alt="" className="h-full w-full object-cover" loading="lazy" />
              {photo.distanceKm !== undefined && (
                <span className="absolute bottom-0 right-0 rounded-tl bg-black/65 px-1 text-[8px] font-bold text-white">
                  {photo.distanceKm}km
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Scrollable Body */}
      <div className="custom-scroll flex-1 overflow-y-auto px-4 py-3.5">
        {/* Tagline & Description */}
        <div className="rounded-2xl border border-[#14532d]/10 bg-white p-3.5 shadow-xs">
          <p className="text-sm font-bold leading-snug text-[#14532d]">
            “{village.tagline[language]}”
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#3a463d]">
            {village.description[language]}
          </p>

          {/* Tags & Wikipedia Link */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {allTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#14532d]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#14532d]"
              >
                # {t.tags[tag]}
              </span>
            ))}
            {village.wikiUrl && (
              <a
                href={village.wikiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#14532d]/20 bg-[#faf8f3] px-2.5 py-0.5 text-[11px] font-bold text-[#14532d] transition hover:bg-[#14532d] hover:text-white"
              >
                <BookOpen className="h-3 w-3" />
                <span>{t.readOnWikipedia}</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            )}
          </div>

          {/* Coordinates & Official Code micro footer */}
          <div className="mt-2.5 space-y-1 border-t border-[#14532d]/8 pt-2 text-[10px] font-medium text-[#758278]">
            <div className="flex items-center justify-between">
              <span>
                GPS: {village.coordinates[1].toFixed(4)}°N, {village.coordinates[0].toFixed(4)}°E
              </span>
              {!village.isUserCreated && (
                <span>
                  {t.officialCodeLabel}: {village.id}
                </span>
              )}
            </div>
            {village.approxGeo && (
              <p className="rounded-md bg-[#fff7ed] px-2 py-1 text-[10px] font-semibold text-[#9a3412]">
                {t.approxGeoNotice}
              </p>
            )}
          </div>
        </div>

        {/* Live Nearby Public Photos & Wikipedia Knowledge (Wikimedia Commons + Wikipedia GeoSearch) */}
        <div className="mt-3.5 rounded-2xl border border-[#14532d]/10 bg-white/90 p-3.5 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#14532d]">
              <Globe2 className="h-3.5 w-3.5 text-[#d9822b]" />
              <span>{t.publicMediaTitle}</span>
            </h3>
            <span className="rounded-full bg-[#14532d]/8 px-2 py-0.5 text-[9px] font-bold text-[#14532d]">
              Wikimedia / CC
            </span>
          </div>

          {nearbyLoading ? (
            <div className="flex items-center gap-2 py-3 text-xs text-[#5c685f]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#d9822b]" />
              <span>{t.publicMediaLoading}</span>
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Nearby Wikipedia articles */}
              {nearbyData && nearbyData.articles.length > 0 && (
                <div className="space-y-2">
                  {nearbyData.articles.map((art) => (
                    <a
                      key={`${art.lang}-${art.pageid}`}
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2.5 rounded-xl border border-[#14532d]/10 bg-[#faf8f3] p-2.5 transition hover:border-[#14532d]/35 hover:bg-white"
                    >
                      {art.thumbUrl ? (
                        <img
                          src={art.thumbUrl}
                          alt={art.title}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#14532d]/10 text-[#14532d]">
                          <BookOpen className="h-4 w-4" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-xs font-bold text-[#14532d]">
                            {art.title}
                          </span>
                          <span className="shrink-0 rounded bg-[#14532d]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#14532d]">
                            {art.distanceKm} km · {art.lang.toUpperCase()}
                          </span>
                        </div>
                        {art.extract && (
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#4b584e]">
                            {art.extract}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}

              {/* Nearby Geotagged Wikimedia Photos mini grid */}
              {nearbyData && nearbyData.photos.length > 0 ? (
                <div>
                  <p className="mb-1.5 text-[10px] font-semibold text-[#6b756d]">
                    Wikimedia Commons ({nearbyData.photos.length}) · {t.nearbyPhotosHint}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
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
                          className="group relative h-16 overflow-hidden rounded-lg border border-black/10 bg-[#e6ece7] text-left"
                        >
                          <img
                            src={np.thumbUrl}
                            alt={np.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-1.5 py-0.5 text-[9px] font-semibold text-white">
                            {np.distanceKm} km
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                (!nearbyData || nearbyData.articles.length === 0) && (
                  <p className="py-1 text-[11px] leading-relaxed text-[#6b756d]">
                    {t.publicMediaEmpty}
                  </p>
                )
              )}
            </div>
          )}
        </div>

        {/* Community Stories & Photos */}
        <div className="mt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-extrabold tracking-wide text-[#1c241e]">
              {t.communityPosts} ({village.posts.length})
            </h3>
          </div>

          {village.posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#14532d]/20 bg-white/60 px-4 py-5 text-center">
              <p className="text-xs leading-relaxed text-[#5c685f]">{t.noPostsYet}</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {village.posts.map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-2xl border border-[#14532d]/10 bg-white p-3.5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#14532d]/10 text-[#14532d]">
                        <User className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1c241e]">
                          {post.authorName}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#6b756d]">
                          <span className="rounded-full bg-[#eab308]/20 px-1.5 py-0.2 font-semibold text-[#92540c]">
                            {t.relations[post.relation]}
                          </span>
                          <span>{post.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleLike(village.id, post.id)}
                      className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                        post.likedByMe
                          ? 'bg-[#fee2e2] text-[#dc2626]'
                          : 'bg-[#f4f2ec] text-[#5c685f] hover:bg-[#fee2e2]/60 hover:text-[#dc2626]'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${post.likedByMe ? 'fill-current' : ''}`}
                      />
                      <span>{post.likes}</span>
                    </button>
                  </div>

                  {post.photoUrl && (
                    <div className="mt-2.5 overflow-hidden rounded-xl border border-black/5">
                      <img
                        src={post.photoUrl}
                        alt=""
                        className="max-h-48 w-full object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-2.5 whitespace-pre-wrap text-xs leading-relaxed text-[#2c362e]">
                    {post.text}
                  </p>

                  {post.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#faf8f3] px-2 py-0.5 text-[10px] font-semibold text-[#14532d]/80"
                        >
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

      {/* Sticky Bottom CTA: Add Info & Photo */}
      <div className="shrink-0 border-t border-[#14532d]/10 bg-[#faf8f3] p-3.5">
        <button
          type="button"
          onClick={onOpenAddPost}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#14532d] to-[#1d6f45] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.99]"
        >
          <MessageSquarePlus className="h-4 w-4 text-[#fde68a]" />
          <span>{t.addPostButton}</span>
        </button>
      </div>
    </section>
  );
};
