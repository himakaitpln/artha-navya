import React, { useMemo } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import {
  BUREAU_UNITS,
  DEPARTMENT_UNITS,
  EXECUTIVE_MEMBERS,
  FilterCategory,
  SEKBEN_MEMBERS,
} from '../data/lineup';
import {
  filterUnitByQuery,
  memberMatchesQuery,
  normalizeQuery,
} from '../utils/searchAndFilter';
import { ExecutiveSection } from './ExecutiveSection';
import { UnitShowcaseSection } from './UnitShowcaseSection';

interface FullLineupViewProps {
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  quickQuery: string;
  onChangeQuickQuery: (query: string) => void;
  highlightedNim: string | null;
  expandedUnitIds: Record<string, boolean>;
  onToggleUnit: (unitId: string) => void;
  onExpandUnit: (unitId: string) => void;
  onOpenCommandSearch: () => void;
  registerMemberRef: (nim: string, el: HTMLElement | null) => void;
}

const CATEGORY_OPTIONS: { id: FilterCategory; label: string; count: number }[] = [
  { id: 'all', label: 'ALL', count: 56 },
  { id: 'exec_sekben', label: 'PIMPINAN & SEKBEN', count: 8 },
  { id: 'departments', label: 'DEPARTMENTS', count: 30 },
  { id: 'bureaus', label: 'BUREAUS', count: 18 },
];

export const FullLineupView: React.FC<FullLineupViewProps> = ({
  activeCategory,
  onSelectCategory,
  quickQuery,
  onChangeQuickQuery,
  highlightedNim,
  expandedUnitIds,
  onToggleUnit,
  onExpandUnit,
  onOpenCommandSearch,
  registerMemberRef,
}) => {
  const normalizedQuery = useMemo(() => normalizeQuery(quickQuery), [quickQuery]);
  const hasQuickFilter = normalizedQuery.length > 0;

  const visibleExecutiveMembers = useMemo(() => {
    if (activeCategory === 'departments' || activeCategory === 'bureaus') return [];
    if (!hasQuickFilter) return EXECUTIVE_MEMBERS;
    return EXECUTIVE_MEMBERS.filter((m) => memberMatchesQuery(m, normalizedQuery));
  }, [activeCategory, hasQuickFilter, normalizedQuery]);

  const visibleSekbenMembers = useMemo(() => {
    if (activeCategory === 'departments' || activeCategory === 'bureaus') return [];
    if (!hasQuickFilter) return SEKBEN_MEMBERS;
    return SEKBEN_MEMBERS.filter((m) => memberMatchesQuery(m, normalizedQuery));
  }, [activeCategory, hasQuickFilter, normalizedQuery]);

  const visibleDepartments = useMemo(() => {
    if (activeCategory === 'exec_sekben' || activeCategory === 'bureaus') return [];
    if (!hasQuickFilter) return DEPARTMENT_UNITS;
    return DEPARTMENT_UNITS.map((unit) => filterUnitByQuery(unit, normalizedQuery)).filter(
      (u): u is NonNullable<typeof u> => u !== null
    );
  }, [activeCategory, hasQuickFilter, normalizedQuery]);

  const visibleBureaus = useMemo(() => {
    if (activeCategory === 'exec_sekben' || activeCategory === 'departments') return [];
    if (!hasQuickFilter) return BUREAU_UNITS;
    return BUREAU_UNITS.map((unit) => filterUnitByQuery(unit, normalizedQuery)).filter(
      (u): u is NonNullable<typeof u> => u !== null
    );
  }, [activeCategory, hasQuickFilter, normalizedQuery]);

  const totalDisplayedStewards = useMemo(() => {
    const countUnitMatches = (units: typeof visibleDepartments) =>
      units.reduce((sum, unit) => {
        const unitNameMatches =
          !hasQuickFilter || unit.name.toLowerCase().includes(normalizedQuery);
        const includeHead =
          unitNameMatches || memberMatchesQuery(unit.head, normalizedQuery);
        const divCount = unit.divisions.reduce(
          (acc, div) => acc + div.kadiv.length + div.wakadiv.length,
          0
        );
        return sum + (includeHead ? 1 : 0) + divCount;
      }, 0);

    return (
      visibleExecutiveMembers.length +
      visibleSekbenMembers.length +
      countUnitMatches(visibleDepartments) +
      countUnitMatches(visibleBureaus)
    );
  }, [
    hasQuickFilter,
    normalizedQuery,
    visibleBureaus,
    visibleDepartments,
    visibleExecutiveMembers.length,
    visibleSekbenMembers.length,
  ]);

  const isEmpty =
    visibleExecutiveMembers.length === 0 &&
    visibleSekbenMembers.length === 0 &&
    visibleDepartments.length === 0 &&
    visibleBureaus.length === 0;

  return (
    <div className="min-h-[calc(100vh-10rem)] bg-[#041022]">
      {/* Compact Editorial Roster Header */}
      <section
        id="roster-index"
        aria-labelledby="heading-full-lineup"
        className="border-b border-[#CCA562]/15 bg-gradient-to-b from-[#09365D]/30 via-[#041022] to-[#041022] pt-10 pb-8 sm:pt-14 sm:pb-10"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#CCA562]/18 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                (02) · CABINET DIRECTORY 2026/2027
              </p>
              <h1
                id="heading-full-lineup"
                className="mt-2 font-display text-3xl font-bold tracking-[0.06em] text-[#F4E6C3] uppercase sm:text-5xl lg:text-6xl"
              >
                THE 56 LINEUP
              </h1>
              <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                Direktori resmi pengurus Kabinet Artha Navya HIMAKA IT-PLN. Buka setiap
                accordion bidang untuk melihat deskripsi unit, program kerja unggulan,
                jobdesk divisi, dan daftar lengkap pengurus.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <div className="rounded-full border border-[#CCA562]/30 bg-[#041022]/70 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-[#CCA562] uppercase tabular-nums">
                {totalDisplayedStewards} / 56 SHOWING
              </div>
              <button
                type="button"
                onClick={onOpenCommandSearch}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[#CCA562]/45 bg-[#09365D]/40 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#F8F9FA] uppercase transition-colors hover:border-[#CCA562] hover:text-[#CCA562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562]"
              >
                <Search className="h-3.5 w-3.5 text-[#CCA562]" aria-hidden="true" />
                <span>SPOTLIGHT NIM (CMD+K)</span>
              </button>
            </div>
          </div>

          {/* Filter Pills + Embedded Quick-Filter Input */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter cabinet roster by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(option.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562] sm:px-4 sm:text-[11px] ${
                      isActive
                        ? 'border-[#CCA562] bg-[#CCA562] font-semibold text-[#041022]'
                        : 'border-[#CCA562]/28 bg-[#041022]/70 text-[#94A3B8] hover:border-[#CCA562]/70 hover:text-[#F8F9FA]'
                    }`}
                  >
                    <span>
                      {option.label} ({option.count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Embedded Quick Filter Input */}
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="lineup-quick-filter" className="sr-only">
                Filter by Name, NIM, or Division
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#CCA562]"
                aria-hidden="true"
              />
              <input
                id="lineup-quick-filter"
                type="text"
                value={quickQuery}
                onChange={(e) => onChangeQuickQuery(e.target.value)}
                placeholder="Filter by Name, NIM, or Division..."
                className="min-h-[42px] w-full rounded-full border border-[#CCA562]/30 bg-[#041022]/85 py-2 pr-10 pl-11 text-xs text-[#F8F9FA] placeholder-[#94A3B8]/75 transition-colors focus:border-[#CCA562] focus:outline-none sm:text-sm"
              />
              {quickQuery && (
                <button
                  type="button"
                  onClick={() => onChangeQuickQuery('')}
                  aria-label="Clear quick filter"
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#94A3B8] transition-colors hover:bg-[#09365D]/60 hover:text-[#F8F9FA]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Empty Filter State */}
      {isEmpty ? (
        <section className="py-20">
          <div className="mx-auto max-w-xl px-4 text-center">
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#CCA562] uppercase">
              0 MATCHES FOUND
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-3xl">
              No Matching Steward or Division
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
              Tidak ditemukan pengurus atau divisi untuk pencarian &ldquo;{quickQuery.trim()}&rdquo;
              pada kategori yang dipilih.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onChangeQuickQuery('');
              }}
              className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#CCA562] px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#041022] uppercase transition-colors hover:bg-[#F8F9FA]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>RESET FILTERS</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <ExecutiveSection
            executiveMembers={visibleExecutiveMembers}
            sekbenMembers={visibleSekbenMembers}
            highlightedNim={highlightedNim}
            expandedUnitIds={expandedUnitIds}
            forceExpandOnFilter={hasQuickFilter}
            onToggleUnit={onToggleUnit}
            registerRef={registerMemberRef}
          />

          <UnitShowcaseSection
            sectionId="section-departments"
            headingId="heading-departments"
            bigNumber="03"
            sectionNumber="(03)"
            sectionKicker="Operational Departments"
            sectionTitle="Departments"
            sectionDescription="Four strategic departments driving human capital growth, student welfare, competitive research, and external diplomacy."
            units={visibleDepartments}
            allUnitsLabel="All Departments"
            highlightedNim={highlightedNim}
            expandedUnitIds={expandedUnitIds}
            forceExpandOnFilter={hasQuickFilter}
            filterQuery={quickQuery}
            onToggleUnit={onToggleUnit}
            onExpandUnit={onExpandUnit}
            registerRef={registerMemberRef}
          />

          <UnitShowcaseSection
            sectionId="section-bureaus"
            headingId="heading-bureaus"
            bigNumber="04"
            sectionNumber="(04)"
            sectionKicker="Creative, Asset & Commercial"
            sectionTitle="Bureaus"
            sectionDescription="Three specialized bureaus orchestrating brand identity, media documentation, inventory logistics, and commercial partnerships."
            units={visibleBureaus}
            allUnitsLabel="All Bureaus"
            highlightedNim={highlightedNim}
            expandedUnitIds={expandedUnitIds}
            forceExpandOnFilter={hasQuickFilter}
            filterQuery={quickQuery}
            onToggleUnit={onToggleUnit}
            onExpandUnit={onExpandUnit}
            registerRef={registerMemberRef}
          />
        </>
      )}
    </div>
  );
};
