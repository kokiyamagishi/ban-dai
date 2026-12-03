import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Plus,
  RotateCcw,
  Search,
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

  const districtVillages = useMemo(() => {
    if (!selectedDistrictId) return [];
    return villages
      .filter((v) => v.districtId === selectedDistrictId)
      .sort((a, b) => a.name[language].localeCompare(b.name[language]));
  }, [villages, selectedDistrictId, language]);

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
    <aside className="pointer-events-auto w-full max-w-[340px] lg:w-[328px]">
      {/* Mobile Compact Bar */}
      <div className="mb-2 flex items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="flex items-center gap-2 rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-xs font-medium text-[#18181b] shadow-sm"
        >
          <Search className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={1.5} />
          <span>{mobileExpanded ? t.collapseSearch : t.expandSearch}</span>
          {mobileExpanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={1.5} />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={1.5} />
          )}
        </button>

        <button
          type="button"
          onClick={onStartAddVillage}
          className="flex items-center gap-1 rounded-md border border-[#e4e4e0] bg-white px-3 py-2 text-xs font-medium text-[#18181b] shadow-sm"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{t.addVillageButton}</span>
        </button>
      </div>

      {/* Main Search & Cascading Selector Sidebar (Solid surface, 1px border) */}
      <div
        className={`${
          mobileExpanded ? 'block' : 'hidden lg:block'
        } rounded-lg border border-[#e4e4e0] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)]`}
      >
        {/* 1. Search Box */}
        <div className="border-b border-[#e4e4e0] p-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-md border border-[#d4d4d0] bg-white py-2 pl-9 pr-8 text-sm text-[#18181b] placeholder-[#71717a] transition focus:border-[#165B3A] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#71717a] hover:bg-[#f4f4f1] hover:text-[#18181b]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}

            {/* Instant Search Results Popover */}
            {query.trim().length > 0 && (
              <div className="custom-scroll absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-lg border border-[#e4e4e0] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                <div className="flex items-center justify-between border-b border-[#e4e4e0] bg-[#f7f7f5] px-3 py-2 text-xs text-[#52525b] tabular-nums">
                  <span>
                    {totalMatches.toLocaleString()} {t.searchMatchesHint}
                  </span>
                  {selectedProvinceId && (
                    <span className="font-medium text-[#165B3A]">
                      {provinceById.get(selectedProvinceId)?.name[language]}
                    </span>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-[#71717a]">
                    一致する村が見つかりません
                  </div>
                ) : (
                  <div className="divide-y divide-[#f0f0ec]">
                    {searchResults.map((v) => {
                      const prov = provinceById.get(v.provinceId);
                      const dist = districtById.get(v.districtId);
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => handlePickVillage(v)}
                          className="flex w-full items-start gap-2 px-3 py-2 text-left transition hover:bg-[#f7f7f5]"
                        >
                          <MapPin
                            className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                              v.featured || v.heroCredit || v.posts.length > 0
                                ? 'text-[#165B3A]'
                                : 'text-[#a1a1aa]'
                            }`}
                            strokeWidth={1.75}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium text-[#18181b]">
                              {v.name[language]}
                              {language !== 'lo' && (
                                <span className="ml-2 text-xs font-normal text-[#71717a]">
                                  {v.name.lo}
                                </span>
                              )}
                            </div>
                            <div className="truncate text-xs text-[#71717a]">
                              {prov?.name[language]} / {dist?.name[language]}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 2. Administrative Division Selectors */}
        <div className="space-y-3 border-b border-[#e4e4e0] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525b]">{t.welcomeHint}</span>
            {(selectedProvinceId || selectedVillageId) && (
              <button
                type="button"
                onClick={onResetView}
                className="flex items-center gap-1 text-xs font-medium text-[#165B3A] hover:underline"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                <span>{t.resetView}</span>
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#52525b]">
              1. {t.provinceLabel}
            </label>
            <select
              value={selectedProvinceId}
              onChange={(e) => onSelectProvince(e.target.value)}
              className="w-full cursor-pointer rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] transition focus:border-[#165B3A] focus:outline-none"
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

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-[#52525b]">
              <span>2. {t.districtLabel}</span>
              {selectedProvinceId && (
                <span className="text-[#71717a] tabular-nums">{filteredDistricts.length}</span>
              )}
            </label>
            <select
              value={selectedDistrictId}
              disabled={!selectedProvinceId}
              onChange={(e) => onSelectDistrict(e.target.value)}
              className="w-full cursor-pointer rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm text-[#18181b] transition focus:border-[#165B3A] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#f7f7f5] disabled:text-[#a1a1aa]"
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

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-[#52525b]">
              <span>3. {t.villageLabel}</span>
              {selectedDistrictId && (
                <span className="text-[#71717a] tabular-nums">{districtVillages.length}</span>
              )}
            </label>
            <select
              value={selectedVillageId ?? ''}
              disabled={!selectedDistrictId}
              onChange={(e) => {
                const found = districtVillages.find((v) => v.id === e.target.value);
                if (found) handlePickVillage(found);
              }}
              className="w-full cursor-pointer rounded-md border border-[#d4d4d0] bg-white px-3 py-2 text-sm font-medium text-[#18181b] transition focus:border-[#165B3A] focus:outline-none disabled:cursor-not-allowed disabled:bg-[#f7f7f5] disabled:font-normal disabled:text-[#a1a1aa]"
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

        {/* 3. Notable Villages Quick List */}
        <div className="p-4">
          <p className="mb-2 text-xs font-semibold text-[#52525b]">{t.featuredTitle}</p>
          <div className="flex flex-wrap gap-2">
            {featuredVillages.map((v) => {
              const active = v.id === selectedVillageId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handlePickVillage(v)}
                  className={`rounded-md border px-2 py-1 text-xs font-medium transition ${
                    active
                      ? 'border-[#165B3A] bg-[#165B3A] text-white'
                      : 'border-[#e4e4e0] bg-[#f7f7f5] text-[#27272a] hover:border-[#165B3A] hover:text-[#165B3A]'
                  }`}
                >
                  {v.name[language]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};
