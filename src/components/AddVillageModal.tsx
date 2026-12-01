import React, { useMemo, useState } from 'react';
import { MapPin, PlusCircle, X } from 'lucide-react';
import { LAOS_PRESET_PHOTOS } from '../data/presetPhotos';
import { UI_TEXT } from '../i18n';
import { District, Language, Province, Village, VillageTag } from '../types';

interface AddVillageModalProps {
  language: Language;
  provinces: Province[];
  districts: District[];
  pickedCoords: [number, number];
  onClose: () => void;
  onRepickLocation: () => void;
  onCreateVillage: (village: Village) => void;
}

const ALL_TAGS: VillageTag[] = [
  'nature',
  'food',
  'craft',
  'temple',
  'river',
  'coffee',
  'festival',
  'mountain',
];

export const AddVillageModal: React.FC<AddVillageModalProps> = ({
  language,
  provinces,
  districts,
  pickedCoords,
  onClose,
  onRepickLocation,
  onCreateVillage,
}) => {
  const t = UI_TEXT[language];

  // Auto-select nearest province as helpful default
  const nearestProvince = useMemo(() => {
    let best = provinces[0];
    let bestDist = Infinity;
    provinces.forEach((p) => {
      const dx = p.center[0] - pickedCoords[0];
      const dy = p.center[1] - pickedCoords[1];
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        best = p;
      }
    });
    return best;
  }, [provinces, pickedCoords]);

  const [provinceId, setProvinceId] = useState(nearestProvince.id);
  const availableDistricts = useMemo(
    () => districts.filter((d) => d.provinceId === provinceId),
    [districts, provinceId]
  );
  const [districtId, setDistrictId] = useState(availableDistricts[0]?.id ?? '');
  const [nameLo, setNameLo] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [nameJa, setNameJa] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTags, setSelectedTags] = useState<VillageTag[]>(['nature']);
  const [heroImage, setHeroImage] = useState(LAOS_PRESET_PHOTOS[2].url);

  const handleProvinceChange = (nextProvId: string) => {
    setProvinceId(nextProvId);
    const nextDists = districts.filter((d) => d.provinceId === nextProvId);
    setDistrictId(nextDists[0]?.id ?? '');
  };

  const toggleTag = (tag: VillageTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackName = nameEn.trim() || nameLo.trim() || nameJa.trim();
    if (!fallbackName) return;

    const newVillage: Village = {
      id: `ban-custom-${Date.now()}`,
      provinceId,
      districtId: districtId || availableDistricts[0]?.id || '',
      name: {
        lo: nameLo.trim() || fallbackName,
        en: nameEn.trim() || fallbackName,
        ja: nameJa.trim() || fallbackName,
      },
      coordinates: pickedCoords,
      tagline: {
        lo: tagline.trim() || 'ບ້ານໃໝ່ທີ່ຊຸມຊົນຮ່ວມກັນເພີ່ມໃນແຜນທີ່',
        en: tagline.trim() || 'Community-registered village in Laos',
        ja: tagline.trim() || 'みんなが地図に登録したラオスの村',
      },
      description: {
        lo: description.trim() || tagline.trim() || 'ມາຮ່ວມກັນຂຽນຂໍ້ມູນ ແລະ ແບ່ງປັນຮູບພາບຂອງບ້ານນີ້ກັນເລີຍ!',
        en: description.trim() || tagline.trim() || 'Share photos, stories, and local highlights for this village!',
        ja: description.trim() || tagline.trim() || 'この村の写真や特徴をみんなで書き込んで育てましょう！',
      },
      tags: selectedTags,
      heroImage,
      isUserCreated: true,
      posts: [],
    };

    onCreateVillage(newVillage);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#faf8f3] shadow-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#14532d]/10 bg-white px-5 py-4">
          <div>
            <h2 className="text-base font-extrabold text-[#14532d]">{t.addVillageTitle}</h2>
            <p className="text-xs text-[#5c685f]">{t.addVillageSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5c685f] hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="custom-scroll flex-1 space-y-3.5 overflow-y-auto p-5">
          {/* Coordinates Pill */}
          <div className="flex items-center justify-between rounded-xl border border-[#d9822b]/30 bg-[#fff7ed] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#9a3412]">
              <MapPin className="h-4 w-4 text-[#ea580c]" />
              <span>
                {t.pickedCoords}: {pickedCoords[1].toFixed(4)}°N, {pickedCoords[0].toFixed(4)}°E
              </span>
            </div>
            <button
              type="button"
              onClick={onRepickLocation}
              className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#9a3412] shadow-xs hover:bg-[#ffedd5]"
            >
              GPS変更
            </button>
          </div>

          {/* Province & District */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#2b382f]">
                {t.provinceLabel}
              </label>
              <select
                value={provinceId}
                onChange={(e) => handleProvinceChange(e.target.value)}
                className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3 py-2 text-xs font-semibold text-[#1c241e]"
              >
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[language]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#2b382f]">
                {t.districtLabel}
              </label>
              <select
                value={districtId}
                onChange={(e) => setDistrictId(e.target.value)}
                className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3 py-2 text-xs font-semibold text-[#1c241e]"
              >
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[language]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Village Names */}
          <div className="space-y-2.5">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#2b382f]">
                {t.villageNameLo}
              </label>
              <input
                type="text"
                value={nameLo}
                onChange={(e) => setNameLo(e.target.value)}
                placeholder="ບ້ານ..."
                className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#2b382f]">
                  {t.villageNameEn} *
                </label>
                <input
                  type="text"
                  required={!nameLo.trim() && !nameJa.trim()}
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="Ban ..."
                  className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#2b382f]">
                  {t.villageNameJa}
                </label>
                <input
                  type="text"
                  value={nameJa}
                  onChange={(e) => setNameJa(e.target.value)}
                  placeholder="バーン・..."
                  className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Tagline & Description */}
          <div>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder={t.villageTaglinePlaceholder}
              className="w-full rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none"
            />
          </div>
          <div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.villageDescPlaceholder}
              className="w-full resize-none rounded-xl border border-[#14532d]/15 bg-white px-3.5 py-2 text-sm text-[#1c241e] focus:border-[#14532d] focus:outline-none"
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {ALL_TAGS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[#14532d] text-white'
                      : 'border border-[#14532d]/15 bg-white text-[#344237]'
                  }`}
                >
                  #{t.tags[tag]}
                </button>
              );
            })}
          </div>

          {/* Cover image picker */}
          <div className="grid grid-cols-3 gap-2">
            {LAOS_PRESET_PHOTOS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setHeroImage(preset.url)}
                className={`relative overflow-hidden rounded-lg border-2 transition ${
                  heroImage === preset.url
                    ? 'border-[#d9822b] ring-2 ring-[#d9822b]/30'
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={preset.url} alt="" className="h-12 w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-1 py-0.5 text-[9px] font-semibold text-white">
                  {preset.label[language]}
                </span>
              </button>
            ))}
          </div>

          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#14532d]/10 bg-white px-5 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-bold text-[#5c685f] hover:bg-black/5"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-[#d9822b] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#b86717]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{t.createVillageSubmit}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
