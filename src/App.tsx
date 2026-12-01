import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Globe, Layers, Loader2, Map as MapIcon, MapPin, X } from 'lucide-react';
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
import { District, Language, Province, Village, VillagePost } from './types';

export const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ja');
  const [mapStyle, setMapStyle] = useState<MapStyleMode>('street');

  const [loading, setLoading] = useState(true);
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
      flyTo(village.coordinates, village.approxGeo ? 12.6 : 14.5, 28, 1700);

      const url = new URL(window.location.href);
      url.searchParams.set('village', village.id);
      window.history.replaceState({}, '', url.toString());
    },
    [flyTo]
  );

  // Load full 8,509-village Laos dataset on startup
  useEffect(() => {
    let cancelled = false;
    fetchLaosDataset()
      .then((data) => {
        if (cancelled) return;
        setProvinces(data.provinces);
        setDistricts(data.districts);
        setVillages(data.villages);
        setLoading(false);

        const params = new URLSearchParams(window.location.search);
        const villageParam = params.get('village');
        if (villageParam) {
          const found = data.villages.find((v) => v.id === villageParam);
          if (found) {
            window.setTimeout(() => handleSelectVillage(found), 450);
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
  }, [handleSelectVillage]);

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
      flyTo(prov.center, prov.zoom, 0, 1250);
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
      flyTo(dist.center, dist.zoom, 10, 1200);
    }
  };

  const handleResetView = () => {
    setSelectedProvinceId('');
    setSelectedDistrictId('');
    setSelectedVillageId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('village');
    window.history.replaceState({}, '', url.toString());
    flyTo(LAOS_CENTER, LAOS_DEFAULT_ZOOM, 0, 1300);
  };

  const handleAddPost = (
    villageId: string,
    newPostData: Omit<VillagePost, 'id' | 'likes' | 'createdAt'>
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    const createdPost: VillagePost = {
      ...newPostData,
      id: `post-${Date.now()}`,
      likes: 1,
      likedByMe: true,
      createdAt: today,
    };

    // Save compactly to overlay localStorage
    const overlay = loadUserOverlay();
    overlay.postsByVillage[villageId] = [
      createdPost,
      ...(overlay.postsByVillage[villageId] ?? []),
    ];
    saveUserOverlay(overlay);

    setVillages((prev) =>
      prev.map((v) =>
        v.id === villageId ? { ...v, posts: [createdPost, ...v.posts] } : v
      )
    );
    showToastMessage(
      language === 'lo'
        ? 'ບັນທຶກຂໍ້ມູນບ້ານແລ້ວ!'
        : language === 'ja'
          ? '村の情報を投稿しました！'
          : 'Story published!'
    );
  };

  const handleToggleLike = (villageId: string, postId: string) => {
    const overlay = loadUserOverlay();
    const isNowLiked = !overlay.likedPostIds[postId];
    overlay.likedPostIds[postId] = isNowLiked;

    // Also update user-created post inside overlay if present
    if (overlay.postsByVillage[villageId]) {
      overlay.postsByVillage[villageId] = overlay.postsByVillage[villageId].map((p) => {
        if (p.id !== postId) return p;
        const nextLiked = !p.likedByMe;
        return { ...p, likedByMe: nextLiked, likes: Math.max(0, p.likes + (nextLiked ? 1 : -1)) };
      });
    }
    saveUserOverlay(overlay);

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

  const handleCreateVillage = (newVillage: Village) => {
    const overlay = loadUserOverlay();
    overlay.customVillages = [newVillage, ...overlay.customVillages];
    saveUserOverlay(overlay);

    setVillages((prev) => [newVillage, ...prev]);
    setPickMode(false);
    setShowAddVillageForm(false);
    setPickedCoords(null);
    handleSelectVillage(newVillage);
    showToastMessage(
      language === 'lo'
        ? `ເພີ່ມ ${newVillage.name.lo} ໃສ່ແຜນທີ່ແລ້ວ!`
        : language === 'ja'
          ? `「${newVillage.name.ja}」を地図に登録しました！`
          : `Added ${newVillage.name.en} to the map!`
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
    <div className="relative h-dvh w-screen overflow-hidden bg-[#dce9e0]">
      {/* Full-bleed Laos Clustered WebGL Map */}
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

      {/* Loading Indicator while fetching 8,509 villages */}
      {loading && (
        <div className="fixed left-1/2 top-1/2 z-40 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-2xl border border-[#14532d]/15 bg-[#faf8f3]/96 px-5 py-3 text-sm font-bold text-[#14532d] shadow-2xl backdrop-blur-md">
          <Loader2 className="h-4 w-4 animate-spin text-[#d9822b]" />
          <span>{t.loadingDataset}</span>
        </div>
      )}

      {/* Top Floating Header */}
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4">
        {/* Brand Badge */}
        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#14532d]/15 bg-[#faf8f3]/94 px-3.5 py-2 text-left shadow-xl backdrop-blur-xl transition hover:bg-white"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#14532d] to-[#1e7b4d] text-[#fde68a] shadow-inner">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-[#14532d]">
                Ban Dai?
              </span>
              <span className="text-sm font-bold text-[#c26d18]">ບ້ານໃດ?</span>
            </div>
            <p className="hidden text-[11px] font-medium text-[#526055] sm:block">
              {t.appSubtitle}
            </p>
          </div>
        </button>

        {/* Right Controls: Map Style + Language Switcher */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Street / Satellite switch */}
          <div className="flex items-center rounded-xl border border-[#14532d]/15 bg-[#faf8f3]/94 p-1 shadow-xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setMapStyle('street')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mapStyle === 'street'
                  ? 'bg-[#14532d] text-white shadow-xs'
                  : 'text-[#425247] hover:bg-black/5'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.mapStyleStreet}</span>
            </button>
            <button
              type="button"
              onClick={() => setMapStyle('satellite')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mapStyle === 'satellite'
                  ? 'bg-[#14532d] text-white shadow-xs'
                  : 'text-[#425247] hover:bg-black/5'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.mapStyleSatellite}</span>
            </button>
          </div>

          {/* Language Selector */}
          <div className="flex items-center rounded-xl border border-[#14532d]/15 bg-[#faf8f3]/94 p-1 shadow-xl backdrop-blur-xl">
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#14532d]/65 sm:block" />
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
                className={`rounded-lg px-2 py-1.5 text-xs font-bold transition ${
                  language === item.code
                    ? 'bg-[#d9822b] text-white shadow-xs'
                    : 'text-[#425247] hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Pick Location Banner when adding a new village */}
      {pickMode && !showAddVillageForm && (
        <div className="fixed left-1/2 top-20 z-30 flex w-[92%] max-w-md -translate-x-1/2 flex-col items-center gap-2 rounded-2xl border-2 border-[#ea580c] bg-[#fff7ed]/96 px-4 py-3 text-center shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#9a3412]">
            <MapPin className="h-4 w-4 animate-bounce text-[#ea580c]" />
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
                className="flex items-center gap-1 rounded-xl bg-[#ea580c] px-4 py-1.5 text-xs font-bold text-white shadow-md hover:bg-[#c2410c]"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{t.confirmPinLocation}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPickMode(false);
                setPickedCoords(null);
              }}
              className="flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#5c685f] shadow-xs hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
              <span>{t.cancel}</span>
            </button>
          </div>
        </div>
      )}

      {/* Left Floating Search & Selector Panel */}
      {!pickMode && !loading && (
        <div className="pointer-events-none fixed left-3 right-3 top-[72px] z-20 sm:left-4 sm:right-auto sm:top-[84px]">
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

      {/* Village Detail Card (Right floating on Desktop, Bottom Sheet on Mobile) */}
      {selectedVillage && !pickMode && (
        <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-25 flex justify-center lg:bottom-4 lg:left-auto lg:right-4 lg:top-[84px] lg:items-start">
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

      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-[#14532d] px-4 py-2 text-xs font-bold text-[#faf8f3] shadow-2xl ring-2 ring-[#eab308]/60">
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
