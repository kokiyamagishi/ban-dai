import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  Layers,
  Loader2,
  Map as MapIcon,
  MapPin,
  Plus,
  X,
} from 'lucide-react';
import { AddPostModal } from './components/AddPostModal';
import { AddVillageModal } from './components/AddVillageModal';
import { CameraTarget, LaosMap, MapStyleMode } from './components/LaosMap';
import { SearchPanel } from './components/SearchPanel';
import { VillageCard } from './components/VillageCard';
import {
  fetchLaosDataset,
  LAOS_CENTER,
  LAOS_DEFAULT_ZOOM,
  loadUserOverlay,
  saveUserOverlay,
} from './data/loadLaosDataset';
import { UI_TEXT } from './i18n';
import {
  createCloudPost,
  createCloudVillage,
  fetchCloudBootstrap,
  fetchCloudVillagePosts,
  toggleCloudLike,
} from './services/cloudApi';
import { getLddHomeUrl } from './services/laoDailyDigest';
import { District, Language, Province, Village, VillagePost } from './types';

export const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ja');
  const [mapStyle, setMapStyle] = useState<MapStyleMode>('street');

  const [loading, setLoading] = useState(true);
  const [cloudEnabled, setCloudEnabled] = useState(false);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);

  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('');
  const [selectedVillageId, setSelectedVillageId] = useState<string | null>(null);
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);

  const [showAddPost, setShowAddPost] = useState(false);
  const [pickMode, setPickMode] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<[number, number] | null>(null);
  const [showAddVillageForm, setShowAddVillageForm] = useState(false);

  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const isEmbedMode = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('embed') === '1';
  }, []);

  const t = UI_TEXT[language];

  const showToastMessage = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const flyTo = useCallback(
    (center: [number, number], zoom: number, pitch = 0, duration = 1400) => {
      setCameraTarget({
        center,
        zoom,
        pitch,
        duration,
        nonce: Date.now() + Math.random(),
      });
    },
    []
  );

  const handleSelectVillage = useCallback(
    (village: Village) => {
      setSelectedProvinceId(village.provinceId);
      setSelectedDistrictId(village.districtId);
      setSelectedVillageId(village.id);
      flyTo(village.coordinates, village.approxGeo ? 12.6 : 14.5, 24, 1600);

      const url = new URL(window.location.href);
      url.searchParams.set('village', village.id);
      window.history.replaceState({}, '', url.toString());
    },
    [flyTo]
  );

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchLaosDataset(), fetchCloudBootstrap()])
      .then(([data, cloud]) => {
        if (cancelled) return;
        setProvinces(data.provinces);
        setDistricts(data.districts);
        setCloudEnabled(cloud.enabled);

        let mergedVillages = data.villages;
        if (cloud.enabled) {
          const likedSet = new Set(cloud.likedPostIds);
          const existingIds = new Set(data.villages.map((v) => v.id));
          const cloudCustom = cloud.customVillages
            .filter((cv) => !existingIds.has(cv.id))
            .map((cv) => ({
              ...cv,
              remotePostCount: cloud.postCounts[cv.id] ?? 0,
            }));

          const updatedBase = data.villages.map((v) => ({
            ...v,
            remotePostCount: cloud.postCounts[v.id] ?? 0,
            posts: v.posts.map((p) => {
              const cloudLikes = cloud.likeCounts[p.id];
              const likedByMe = likedSet.has(p.id);
              return {
                ...p,
                likes: p.likes + (cloudLikes ?? 0),
                likedByMe,
              };
            }),
          }));

          mergedVillages = [...cloudCustom, ...updatedBase];
        }

        setVillages(mergedVillages);
        setLoading(false);

        const params = new URLSearchParams(window.location.search);
        const langParam = params.get('lang');
        if (langParam === 'lo' || langParam === 'en' || langParam === 'ja') {
          setLanguage(langParam);
        }

        const villageParam = params.get('village');
        const provinceParam = params.get('province');
        const queryParam = params.get('q')?.trim().toLowerCase();

        if (villageParam) {
          const found = mergedVillages.find((v) => v.id === villageParam);
          if (found) {
            window.setTimeout(() => handleSelectVillage(found), 450);
          }
        } else if (queryParam) {
          const found =
            mergedVillages.find(
              (v) =>
                v.featured &&
                (v.name.ja.toLowerCase().includes(queryParam) ||
                  v.name.en.toLowerCase().includes(queryParam) ||
                  v.name.lo.toLowerCase().includes(queryParam))
            ) ??
            mergedVillages.find(
              (v) =>
                v.name.ja.toLowerCase().includes(queryParam) ||
                v.name.en.toLowerCase().includes(queryParam) ||
                v.name.lo.toLowerCase().includes(queryParam)
            );
          if (found) {
            window.setTimeout(() => handleSelectVillage(found), 450);
          }
        } else if (provinceParam) {
          const prov = data.provinces.find(
            (p) =>
              p.id === provinceParam ||
              p.name.en.toLowerCase().replace(/\s+/g, '-') === provinceParam.toLowerCase()
          );
          if (prov) {
            setSelectedProvinceId(prov.id);
            window.setTimeout(() => flyTo(prov.center, prov.zoom, 0, 1200), 450);
          }
        }
      })
      .catch((err) => {
        console.error('Failed to load dataset:', err);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [handleSelectVillage, flyTo]);

  // Load live shared D1 posts whenever a village card is opened
  useEffect(() => {
    if (!cloudEnabled || !selectedVillageId) return;
    let cancelled = false;
    fetchCloudVillagePosts(selectedVillageId).then((remotePosts) => {
      if (cancelled || !remotePosts) return;
      setVillages((prev) =>
        prev.map((v) => {
          if (v.id !== selectedVillageId) return v;
          const remoteIds = new Set(remotePosts.map((p) => p.id));
          const seedPosts = v.posts.filter((p) => !remoteIds.has(p.id) && !p.id.startsWith('post-'));
          return {
            ...v,
            remotePostCount: remotePosts.length,
            posts: [...remotePosts, ...seedPosts],
          };
        })
      );
    });
    return () => {
      cancelled = true;
    };
  }, [cloudEnabled, selectedVillageId]);

  const handleSelectProvince = (provinceId: string) => {
    setSelectedProvinceId(provinceId);
    setSelectedDistrictId('');
    setSelectedVillageId(null);

    const url = new URL(window.location.href);
    url.searchParams.delete('village');
    window.history.replaceState({}, '', url.toString());

    if (!provinceId) {
      flyTo(LAOS_CENTER, LAOS_DEFAULT_ZOOM, 0, 1200);
      return;
    }
    const prov = provinces.find((p) => p.id === provinceId);
    if (prov) {
      flyTo(prov.center, prov.zoom, 0, 1200);
    }
  };

  const handleSelectDistrict = (districtId: string) => {
    setSelectedDistrictId(districtId);
    setSelectedVillageId(null);

    if (!districtId) {
      const prov = provinces.find((p) => p.id === selectedProvinceId);
      if (prov) flyTo(prov.center, prov.zoom, 0, 1100);
      return;
    }
    const dist = districts.find((d) => d.id === districtId);
    if (dist) {
      flyTo(dist.center, dist.zoom, 0, 1150);
    }
  };

  const handleResetView = () => {
    setSelectedProvinceId('');
    setSelectedDistrictId('');
    setSelectedVillageId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('village');
    window.history.replaceState({}, '', url.toString());
    flyTo(LAOS_CENTER, LAOS_DEFAULT_ZOOM, 0, 1200);
  };

  const handleAddPost = async (
    villageId: string,
    newPostData: Omit<VillagePost, 'id' | 'likes' | 'createdAt'>
  ) => {
    let createdPost: VillagePost;

    if (cloudEnabled) {
      try {
        createdPost = await createCloudPost(villageId, newPostData);
      } catch (err) {
        showToastMessage(
          err instanceof Error ? err.message : '保存に失敗しました'
        );
        return;
      }
    } else {
      const today = new Date().toISOString().slice(0, 10);
      createdPost = {
        ...newPostData,
        id: `post-${Date.now()}`,
        likes: 1,
        likedByMe: true,
        createdAt: today,
      };
      const overlay = loadUserOverlay();
      overlay.postsByVillage[villageId] = [
        createdPost,
        ...(overlay.postsByVillage[villageId] ?? []),
      ];
      saveUserOverlay(overlay);
    }

    setVillages((prev) =>
      prev.map((v) =>
        v.id === villageId
          ? {
              ...v,
              remotePostCount: (v.remotePostCount ?? 0) + 1,
              posts: [createdPost, ...v.posts],
            }
          : v
      )
    );
    showToastMessage(
      language === 'lo'
        ? 'ບັນທຶກຂໍ້ມູນແລ້ວ'
        : language === 'ja'
          ? '村の記録を保存しました'
          : 'Entry saved'
    );
  };

  const handleToggleLike = (villageId: string, postId: string) => {
    // Optimistic UI update
    setVillages((prev) =>
      prev.map((v) => {
        if (v.id !== villageId) return v;
        return {
          ...v,
          posts: v.posts.map((p) => {
            if (p.id !== postId) return p;
            const nextLiked = !p.likedByMe;
            return {
              ...p,
              likedByMe: nextLiked,
              likes: Math.max(0, p.likes + (nextLiked ? 1 : -1)),
            };
          }),
        };
      })
    );

    if (cloudEnabled) {
      toggleCloudLike(postId).catch(() => {
        // ignore transient network errors
      });
      return;
    }

    const overlay = loadUserOverlay();
    const isNowLiked = !overlay.likedPostIds[postId];
    overlay.likedPostIds[postId] = isNowLiked;

    if (overlay.postsByVillage[villageId]) {
      overlay.postsByVillage[villageId] = overlay.postsByVillage[villageId].map((p) => {
        if (p.id !== postId) return p;
        const nextLiked = !p.likedByMe;
        return { ...p, likedByMe: nextLiked, likes: Math.max(0, p.likes + (nextLiked ? 1 : -1)) };
      });
    }
    saveUserOverlay(overlay);
  };

  const handleShareVillage = async (village: Village) => {
    const url = new URL(window.location.href);
    url.searchParams.set('village', village.id);
    try {
      await navigator.clipboard.writeText(url.toString());
    } catch {
      // ignore clipboard fallback
    }
    setCopied(true);
    showToastMessage(t.copiedLink);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleStartAddVillage = () => {
    setSelectedVillageId(null);
    setPickedCoords(null);
    setShowAddVillageForm(false);
    setPickMode(true);
  };

  const handlePickCoords = useCallback((coords: [number, number]) => {
    setPickedCoords(coords);
  }, []);

  const handleCreateVillage = async (newVillage: Village) => {
    let savedVillage = newVillage;

    if (cloudEnabled) {
      try {
        savedVillage = await createCloudVillage(newVillage);
      } catch (err) {
        showToastMessage(
          err instanceof Error ? err.message : '村の登録に失敗しました'
        );
        return;
      }
    } else {
      const overlay = loadUserOverlay();
      overlay.customVillages = [newVillage, ...overlay.customVillages];
      saveUserOverlay(overlay);
    }

    setVillages((prev) => [savedVillage, ...prev]);
    setPickMode(false);
    setShowAddVillageForm(false);
    setPickedCoords(null);
    handleSelectVillage(savedVillage);
    showToastMessage(
      language === 'lo'
        ? `ເພີ່ມ ${savedVillage.name.lo} ໃສ່ແຜນທີ່ແລ້ວ`
        : language === 'ja'
          ? `「${savedVillage.name.ja}」を地図に登録しました`
          : `Added ${savedVillage.name.en} to the map`
    );
  };

  const selectedVillage = useMemo(
    () => villages.find((v) => v.id === selectedVillageId) ?? null,
    [villages, selectedVillageId]
  );

  const selectedProvince = useMemo(
    () =>
      selectedVillage
        ? provinces.find((p) => p.id === selectedVillage.provinceId)
        : undefined,
    [selectedVillage, provinces]
  );

  const selectedDistrict = useMemo(
    () =>
      selectedVillage
        ? districts.find((d) => d.id === selectedVillage.districtId)
        : undefined,
    [selectedVillage, districts]
  );

  return (
    <div lang={language} className="flex h-dvh w-screen flex-col overflow-hidden bg-[#f7f7f5] text-[#18181b]">
      {/* Solid Editorial Top Bar (Hidden in ?embed=1 mode for Lao Daily Digest iframes) */}
      {!isEmbedMode && (
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-[#e4e4e0] bg-white px-4">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={handleResetView}
            className="flex items-center gap-2 text-left transition hover:opacity-80"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#165B3A] text-white">
              <MapPin className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-base font-semibold text-[#18181b]">Ban Dai?</span>
              <span className="text-sm font-medium text-[#165B3A]">ບ້ານໃດ?</span>
            </span>
          </button>

          {!loading && (
            <div className="hidden items-center gap-2 border-l border-[#e4e4e0] pl-4 text-xs text-[#52525b] tabular-nums xl:flex">
              <span>{t.appSubtitle}</span>
              <span className="text-[#d4d4d0]">/</span>
              <span>
                {provinces.length} {t.provincesUnit} · {districts.length} {t.districtsUnit} ·{' '}
                <strong className="font-semibold text-[#18181b]">
                  {villages.length.toLocaleString()}
                </strong>{' '}
                {t.villagesUnit}
              </span>
            </div>
          )}
        </div>

        {/* Right Utility Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Back-link to Lao Daily Digest main portal */}
          <a
            href={getLddHomeUrl(language)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-md border border-[#e4e4e0] bg-[#f7f7f5] px-3 py-1.5 text-xs font-medium text-[#18181b] transition hover:border-[#165B3A] hover:text-[#165B3A] md:flex"
          >
            <span>Lao Daily Digest</span>
            <ExternalLink className="h-3 w-3 text-[#71717a]" strokeWidth={1.5} />
          </a>

          {/* Map Style Segmented Control */}
          <div className="flex items-center rounded-md border border-[#e4e4e0] bg-[#f7f7f5] p-1">
            <button
              type="button"
              onClick={() => setMapStyle('street')}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${
                mapStyle === 'street'
                  ? 'bg-white text-[#18181b] shadow-xs'
                  : 'text-[#52525b] hover:text-[#18181b]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">{t.mapStyleStreet}</span>
            </button>
            <button
              type="button"
              onClick={() => setMapStyle('satellite')}
              className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${
                mapStyle === 'satellite'
                  ? 'bg-white text-[#18181b] shadow-xs'
                  : 'text-[#52525b] hover:text-[#18181b]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">{t.mapStyleSatellite}</span>
            </button>
          </div>

          {/* Language Segmented Control */}
          <div className="flex items-center rounded-md border border-[#e4e4e0] bg-[#f7f7f5] p-1">
            {(
              [
                { code: 'lo', label: 'ລາວ' },
                { code: 'ja', label: '日本語' },
                { code: 'en', label: 'EN' },
              ] as const
            ).map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLanguage(item.code)}
                className={`rounded px-2 py-1 text-xs font-medium transition ${
                  language === item.code
                    ? 'bg-[#165B3A] text-white'
                    : 'text-[#52525b] hover:text-[#18181b]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Register Missing Village Action */}
          <button
            type="button"
            onClick={handleStartAddVillage}
            className="hidden items-center gap-1 rounded-md border border-[#e4e4e0] bg-white px-3 py-1.5 text-xs font-medium text-[#18181b] transition hover:border-[#165B3A] hover:text-[#165B3A] lg:flex"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{t.addVillageButton}</span>
          </button>
        </div>
      </header>
      )}

      {/* Map Workspace */}
      <div className="relative flex-1 overflow-hidden">
        {isEmbedMode && (
          <a
            href={
              selectedVillage
                ? `https://bandai.laodailydigest.com/?village=${selectedVillage.id}`
                : 'https://bandai.laodailydigest.com/'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-4 top-4 z-30 flex items-center gap-2 rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-xs font-medium text-[#18181b] shadow-sm transition hover:border-[#165B3A] hover:text-[#165B3A]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#165B3A]" strokeWidth={1.75} />
            <span>{t.openFullBanDai}</span>
            <ExternalLink className="h-3 w-3 text-[#71717a]" strokeWidth={1.5} />
          </a>
        )}
        <LaosMap
          villages={villages}
          selectedVillageId={selectedVillageId}
          language={language}
          mapStyle={mapStyle}
          cameraTarget={cameraTarget}
          pickMode={pickMode}
          pickedCoords={pickedCoords}
          onSelectVillage={handleSelectVillage}
          onPickCoords={handlePickCoords}
        />

        {/* Loading Notice */}
        {loading && (
          <div className="fixed left-1/2 top-1/2 z-40 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-lg border border-[#e4e4e0] bg-white px-4 py-3 text-sm font-medium text-[#18181b] shadow-md">
            <Loader2 className="h-4 w-4 animate-spin text-[#165B3A]" strokeWidth={1.75} />
            <span>{t.loadingDataset}</span>
          </div>
        )}

        {/* Pick Location Bar when registering a new village */}
        {pickMode && !showAddVillageForm && (
          <div className="absolute left-1/2 top-4 z-30 flex w-[92%] max-w-md -translate-x-1/2 flex-col items-center gap-3 rounded-lg border border-[#165B3A] bg-white px-4 py-3 text-center shadow-md">
            <div className="flex items-center gap-2 text-xs font-medium text-[#18181b] tabular-nums">
              <MapPin className="h-4 w-4 text-[#165B3A]" strokeWidth={1.75} />
              <span>
                {pickedCoords
                  ? `${pickedCoords[1].toFixed(4)}°N, ${pickedCoords[0].toFixed(4)}°E`
                  : t.clickMapToPick}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {pickedCoords && (
                <button
                  type="button"
                  onClick={() => setShowAddVillageForm(true)}
                  className="flex items-center gap-1 rounded-md bg-[#165B3A] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#11472D]"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{t.confirmPinLocation}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setPickMode(false);
                  setPickedCoords(null);
                }}
                className="flex items-center gap-1 rounded-md border border-[#e4e4e0] bg-white px-3 py-1.5 text-xs font-medium text-[#52525b] hover:bg-[#f7f7f5]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{t.cancel}</span>
              </button>
            </div>
          </div>
        )}

        {/* Left Search & Administrative Filter Panel */}
        {!pickMode && !loading && !isEmbedMode && (
          <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 sm:right-auto">
            <SearchPanel
              language={language}
              provinces={provinces}
              districts={districts}
              villages={villages}
              selectedProvinceId={selectedProvinceId}
              selectedDistrictId={selectedDistrictId}
              selectedVillageId={selectedVillageId}
              onSelectProvince={handleSelectProvince}
              onSelectDistrict={handleSelectDistrict}
              onSelectVillage={handleSelectVillage}
              onResetView={handleResetView}
              onStartAddVillage={handleStartAddVillage}
            />
          </div>
        )}

        {/* Right Editorial Village Profile Sheet */}
        {selectedVillage && !pickMode && (
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex justify-center lg:bottom-4 lg:left-auto lg:right-4 lg:top-4 lg:items-start">
            <VillageCard
              key={selectedVillage.id}
              village={selectedVillage}
              province={selectedProvince}
              district={selectedDistrict}
              language={language}
              onClose={() => setSelectedVillageId(null)}
              onOpenAddPost={() => setShowAddPost(true)}
              onToggleLike={handleToggleLike}
              onShare={handleShareVillage}
              copied={copied}
            />
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div className="absolute left-1/2 top-4 z-50 -translate-x-1/2 rounded-md border border-[#18181b]/15 bg-[#18181b] px-4 py-2 text-xs font-medium text-white shadow-md">
            {toast}
          </div>
        )}
      </div>

      {/* Add Story / Photo Modal */}
      {showAddPost && selectedVillage && (
        <AddPostModal
          village={selectedVillage}
          language={language}
          onClose={() => setShowAddPost(false)}
          onSubmit={handleAddPost}
        />
      )}

      {/* Register Missing Village Modal */}
      {showAddVillageForm && pickedCoords && provinces.length > 0 && (
        <AddVillageModal
          language={language}
          provinces={provinces}
          districts={districts}
          pickedCoords={pickedCoords}
          onClose={() => {
            setShowAddVillageForm(false);
            setPickMode(false);
            setPickedCoords(null);
          }}
          onRepickLocation={() => setShowAddVillageForm(false)}
          onCreateVillage={handleCreateVillage}
        />
      )}
    </div>
  );
};

export default App;
