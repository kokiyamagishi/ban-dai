import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../i18n';
import { District, Language, Province, Village } from '../types';

interface SearchPanelProps {
  language: Language;
  provinces: Province[];
  districts: District[];
  villages: Village[];
  selectedProvinceId: string;
  selectedDistrictId: string;
  selectedVillageId: string | null;
  onSelectProvince: (provinceId: string) => void;
  onSelectDistrict: (districtId: string) => void;
  onSelectVillage: (village: Village) => void;
  onResetView: () => void;
  onStartAddVillage: () => void;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({
  language,
  provinces,
  districts,
  villages,
  selectedProvinceId,
  selectedDistrictId,
  selectedVillageId,
  onSelectProvince,
  onSelectDistrict,
  onSelectVillage,
  onResetView,
  onStartAddVillage,
}) => {
  const t = UI_TEXT[language];
  const [query, setQuery] = useState('');
  const [mobileExpanded, setMobileExpanded] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const provinceById = useMemo(
    () => new Map(provinces.map((p) => [p.id, p])),
    [provinces]
  );

  const districtById = useMemo(
    () => new Map(districts.map((d) => [d.id, d])),
    [districts]
  );

  const filteredDistricts = useMemo(() => {
    if (!selectedProvinceId) return [];
    return districts.filter((d) => d.provinceId === selectedProvinceId);
  }, [districts, selectedProvinceId]);

  // Only populate the <select> options once a district is selected so DOM stays super fast
  const districtVillages = useMemo(() => {
    if (!selectedDistrictId) return [];
    return villages
      .filter((v) => v.districtId === selectedDistrictId)
      .sort((a, b) => a.name[language].localeCompare(b.name[language]));
  }, [villages, selectedDistrictId, language]);

  // Fast instant search across ALL 8,509+ villages
  const { searchResults, totalMatches } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { searchResults: [] as Village[], totalMatches: 0 };

    const qNoSpace = q.replace(/\s+/g, '');
    const matches: Village[] = [];

    for (let i = 0; i < villages.length; i++) {
      const v = villages[i];
      if (selectedProvinceId && v.provinceId !== selectedProvinceId) continue;

      const lo = v.name.lo.toLowerCase();
      const en = v.name.en.toLowerCase();
      const ja = v.name.ja.toLowerCase();

      if (
        lo.includes(q) ||
        en.includes(q) ||
        ja.includes(q) ||
        en.replace(/\s+/g, '').includes(qNoSpace) ||
        v.id.includes(q)
      ) {
        matches.push(v);
        continue;
      }

      // Also match district or province names
      const dist = districtById.get(v.districtId);
      if (
        dist &&
        (dist.name.lo.toLowerCase().includes(q) ||
          dist.name.en.toLowerCase().includes(q) ||
          dist.name.ja.toLowerCase().includes(q))
      ) {
        matches.push(v);
      }
    }

    // Prioritize featured/posts first, then shorter/exact matches
    matches.sort((a, b) => {
      const aScore = (a.featured ? 4 : 0) + (a.posts.length > 0 ? 2 : 0);
      const bScore = (b.featured ? 4 : 0) + (b.posts.length > 0 ? 2 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return a.name.en.length - b.name.en.length;
    });

    return {
      searchResults: matches.slice(0, 25),
      totalMatches: matches.length,
    };
  }, [query, villages, selectedProvinceId, districtById]);

  const featuredVillages = useMemo(
    () => villages.filter((v) => v.featured).slice(0, 6),
    [villages]
  );

  const handlePickVillage = (village: Village) => {
    onSelectVillage(village);
    setQuery('');
    if (window.innerWidth < 1024) {
      setMobileExpanded(false);
    }
  };

  return (
    <aside className="pointer-events-auto w-full max-w-[360px] lg:w-[354px]">
      {/* Mobile toggle pill */}
      <div className="mb-2 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="flex items-center gap-2 rounded-full border border-[#14532d]/15 bg-[#faf8f3]/95 px-4 py-2 text-xs font-bold text-[#14532d] shadow-lg backdrop-blur-md"
        >
          <Search className="h-3.5 w-3.5" />
          <span>{mobileExpanded ? t.collapseSearch : t.expandSearch}</span>
          {mobileExpanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onStartAddVillage}
          className="flex items-center gap-1.5 rounded-full bg-[#d9822b] px-3.5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-[#c26d18]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{t.addVillageButton}</span>
        </button>
      </div>

      {/* Main Search & Cascading Selector Card */}
      <div
        className={`${
          mobileExpanded ? 'block' : 'hidden lg:block'
        } overflow-hidden rounded-2xl border border-[#14532d]/12 bg-[#faf8f3]/94 shadow-2xl backdrop-blur-xl`}
      >
        {/* Top emerald-to-gold accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#14532d] via-[#1f7a4c] to-[#eab308]" />

        <div className="p-4">
          {/* Quick Search Input across all 8,509 villages */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14532d]/55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-[#14532d]/15 bg-white py-2.5 pl-9 pr-8 text-sm text-[#1c241e] placeholder-[#6b756d] shadow-inner transition focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#6b756d] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Instant Search Dropdown */}
            {query.trim().length > 0 && (
              <div className="custom-scroll absolute left-0 right-0 top-full z-40 mt-1.5 max-h-72 overflow-y-auto rounded-xl border border-[#14532d]/15 bg-white p-1.5 shadow-2xl">
                <div className="mb-1 flex items-center justify-between border-b border-black/5 px-2 py-1 text-[10px] font-bold text-[#6b756d]">
                  <span>
                    {totalMatches.toLocaleString()} {t.searchMatchesHint}
                  </span>
                  {selectedProvinceId && (
                    <span className="text-[#14532d]">
                      {provinceById.get(selectedProvinceId)?.name[language]}
                    </span>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <div className="px-3 py-4 text-center text-xs text-[#6b756d]">
                    No matching villages found
                  </div>
                ) : (
                  searchResults.map((v) => {
                    const prov = provinceById.get(v.provinceId);
                    const dist = districtById.get(v.districtId);
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handlePickVillage(v)}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-[#14532d]/8"
                      >
                        <MapPin
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            v.featured || v.posts.length > 0
                              ? 'text-[#d9822b]'
                              : 'text-[#1e7a4e]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-bold text-[#1c241e]">
                            {v.name[language]}
                            {language !== 'lo' && (
                              <span className="ml-1.5 text-xs font-normal text-[#526055]">
                                {v.name.lo}
                              </span>
                            )}
                          </div>
                          <div className="truncate text-[11px] text-[#6b756d]">
                            {prov?.name[language]} › {dist?.name[language]}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Step-by-step Province -> District -> Village */}
          <div className="mt-3.5 space-y-2.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#14532d]/80">
              <Compass className="h-3.5 w-3.5 text-[#d9822b]" />
              <span>{t.welcomeHint}</span>
            </p>

            {/* 1. Province */}
            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-[#425247]">
                1. {t.provinceLabel}
              </label>
              <select
                value={selectedProvinceId}
                onChange={(e) => onSelectProvince(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#14532d]/15 bg-white px-3 py-2 text-sm font-medium text-[#1c241e] shadow-xs transition focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/15"
              >
                <option value="">{t.selectProvince}</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[language]}
                    {language !== 'lo' ? ` (${p.name.lo})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. District */}
            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-[#425247]">
                2. {t.districtLabel}
                {selectedProvinceId && (
                  <span className="ml-1 font-normal text-[#6b756d]">
                    ({filteredDistricts.length})
                  </span>
                )}
              </label>
              <select
                value={selectedDistrictId}
                disabled={!selectedProvinceId}
                onChange={(e) => onSelectDistrict(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#14532d]/15 bg-white px-3 py-2 text-sm font-medium text-[#1c241e] shadow-xs transition focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/15 disabled:cursor-not-allowed disabled:bg-[#f0eee8] disabled:text-[#8b948d]"
              >
                <option value="">{t.selectDistrict}</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[language]}
                    {language !== 'lo' ? ` (${d.name.lo})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Village */}
            <div>
              <label className="mb-1 block text-[11px] font-bold tracking-wide text-[#425247]">
                3. {t.villageLabel}
                {selectedDistrictId && (
                  <span className="ml-1 font-normal text-[#6b756d]">
                    ({districtVillages.length})
                  </span>
                )}
              </label>
              <select
                value={selectedVillageId ?? ''}
                disabled={!selectedDistrictId}
                onChange={(e) => {
                  const found = districtVillages.find((v) => v.id === e.target.value);
                  if (found) handlePickVillage(found);
                }}
                className="w-full cursor-pointer rounded-xl border border-[#14532d]/20 bg-white px-3 py-2 text-sm font-semibold text-[#14532d] shadow-xs transition focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/20 disabled:cursor-not-allowed disabled:bg-[#f0eee8] disabled:font-normal disabled:text-[#8b948d]"
              >
                <option value="">
                  {selectedDistrictId
                    ? `${t.selectVillage} (${districtVillages.length})`
                    : t.selectProvinceOrDistrictFirst}
                </option>
                {districtVillages.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name[language]}
                    {language !== 'lo' ? ` (${v.name.lo})` : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Featured quick-fly chips */}
          <div className="mt-4 border-t border-[#14532d]/10 pt-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] font-bold text-[#425247]">
                <Sparkles className="h-3.5 w-3.5 text-[#d9822b]" />
                {t.featuredTitle}
              </span>
              {(selectedProvinceId || selectedVillageId) && (
                <button
                  type="button"
                  onClick={onResetView}
                  className="flex items-center gap-1 rounded-full bg-[#14532d]/8 px-2 py-0.5 text-[11px] font-semibold text-[#14532d] transition hover:bg-[#14532d]/15"
                >
                  <RotateCcw className="h-3 w-3" />
                  {t.resetView}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {featuredVillages.map((v) => {
                const active = v.id === selectedVillageId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handlePickVillage(v)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'bg-[#14532d] text-[#faf8f3] shadow-sm'
                        : 'border border-[#14532d]/15 bg-white text-[#29382d] hover:border-[#14532d]/40 hover:bg-[#14532d]/6'
                    }`}
                  >
                    {v.name[language]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer stats + Register new village CTA */}
          <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#14532d]/10 pt-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#5a665d]">
              <span>
                <strong className="text-[#14532d]">{provinces.length}</strong> {t.provincesUnit}
              </span>
              <span>·</span>
              <span>
                <strong className="text-[#14532d]">{districts.length}</strong> {t.districtsUnit}
              </span>
              <span>·</span>
              <span>
                <strong className="text-[#d9822b]">{villages.length.toLocaleString()}</strong>{' '}
                {t.villagesUnit}
              </span>
            </div>

            <button
              type="button"
              onClick={onStartAddVillage}
              className="hidden shrink-0 items-center gap-1 rounded-full bg-[#d9822b] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#b86717] lg:flex"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.addVillageButton}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
