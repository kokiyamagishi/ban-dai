import React, { useMemo, useState } from 'react';
import { MapPin, Plus, X } from 'lucide-react';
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
        lo: tagline.trim() || 'ບ້ານທີ່ເພີ່ມໂດຍຜູ້ໃຊ້',
        en: tagline.trim() || 'User-registered village in Laos',
        ja: tagline.trim() || '地図に追加されたラオスの村',
      },
      description: {
        lo: description.trim() || tagline.trim() || 'ສາມາດເພີ່ມຂໍ້ມູນ ແລະ ຮູບພາບຂອງບ້ານນີ້ໄດ້.',
        en: description.trim() || tagline.trim() || 'Add local notes and photos for this village.',
        ja: description.trim() || tagline.trim() || 'この村の写真や特徴を記録できます。',
      },
      tags: selectedTags,
      heroImage,
      isUserCreated: true,
      posts: [],
    };

    onCreateVillage(newVillage);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-lg border border-[#e4e4e0] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.16)] sm:rounded-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e4e4e0] px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-[#18181b]">{t.addVillageTitle}</h2>
            <p className="text-xs text-[#52525b]">{t.addVillageSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#52525b] hover:bg-[#f7f7f5]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-6">
            {/* Coordinates Bar */}
            <div className="flex items-center justify-between rounded-md border border-[#e4e4e0] bg-[#f7f7f5] px-3 py-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#18181b] tabular-nums">
                <MapPin className="h-4 w-4 text-[#165B3A]" strokeWidth={1.75} />
                <span>
                  {t.pickedCoords}: {pickedCoords[1].toFixed(4)}°N, {pickedCoords[0].toFixed(4)}°E
                </span>
              </div>
              <button
                type="button"
                onClick={onRepickLocation}
                className="rounded border border-[#d4d4d0] bg-white px-2 py-1 text-xs font-medium text-[#18181b] hover:border-[#165B3A]"
              >
                変更
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#52525b]">
                  {t.provinceLabel}
                </label>
                <select
                  value={provinceId}
                  onChange={(e) => handleProvinceChange(e.target.value)}
                  className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-xs font-medium text-[#18181b] focus:border-[#165B3A] focus:outline-none"
                >
                  {provinces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[language]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#52525b]">
                  {t.districtLabel}
                </label>
                <select
                  value={districtId}
                  onChange={(e) => setDistrictId(e.target.value)}
                  className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-xs font-medium text-[#18181b] focus:border-[#165B3A] focus:outline-none"
                >
                  {availableDistricts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name[language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#52525b]">
                  {t.villageNameLo}
                </label>
                <input
                  type="text"
                  value={nameLo}
                  onChange={(e) => setNameLo(e.target.value)}
                  placeholder="ບ້ານ..."
                  className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] focus:border-[#165B3A] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#52525b]">
                    {t.villageNameEn} *
                  </label>
                  <input
                    type="text"
                    required={!nameLo.trim() && !nameJa.trim()}
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    placeholder="Ban ..."
                    className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] focus:border-[#165B3A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#52525b]">
                    {t.villageNameJa}
                  </label>
                  <input
                    type="text"
                    value={nameJa}
                    onChange={(e) => setNameJa(e.target.value)}
                    placeholder="バーン・..."
                    className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] focus:border-[#165B3A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder={t.villageTaglinePlaceholder}
              className="w-full rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] focus:border-[#165B3A] focus:outline-none"
            />
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.villageDescPlaceholder}
              className="w-full resize-none rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm leading-relaxed text-[#18181b] focus:border-[#165B3A] focus:outline-none"
            />

            <div className="flex flex-wrap gap-2">
              {ALL_TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-md border px-2 py-1 text-xs font-medium transition ${
                      active
                        ? 'border-[#165B3A] bg-[#165B3A] text-white'
                        : 'border-[#e4e4e0] bg-[#f7f7f5] text-[#52525b]'
                    }`}
                  >
                    {t.tags[tag]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {LAOS_PRESET_PHOTOS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setHeroImage(preset.url)}
                  className={`relative overflow-hidden rounded border text-left transition ${
                    heroImage === preset.url
                      ? 'border-[#165B3A] ring-2 ring-[#165B3A]/25'
                      : 'border-[#e4e4e0] opacity-85 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt="" className="h-12 w-full object-cover" />
                  <span className="block truncate bg-white px-1.5 py-1 text-[10px] font-medium text-[#27272a]">
                    {preset.label[language]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#e4e4e0] bg-[#f7f7f5] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#e4e4e0] bg-white px-4 py-2 text-xs font-medium text-[#52525b] hover:bg-[#f7f7f5]"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="flex items-center gap-1 rounded-md bg-[#165B3A] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#11472D]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{t.createVillageSubmit}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
