import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { CabinetUnit } from '../data/lineup';
import { getUnitMembers } from '../utils/searchAndFilter';
import { MemberRow } from './MemberRow';

interface UnitShowcaseSectionProps {
  sectionId: string;
  headingId: string;
  bigNumber: string;
  sectionNumber: string;
  sectionKicker: string;
  sectionTitle: string;
  sectionDescription: string;
  units: CabinetUnit[];
  allUnitsLabel: string;
  highlightedNim: string | null;
  expandedUnitIds: Record<string, boolean>;
  forceExpandOnFilter?: boolean;
  filterQuery?: string;
  onToggleUnit: (unitId: string) => void;
  onExpandUnit: (unitId: string) => void;
  registerRef: (nim: string, el: HTMLElement | null) => void;
}

export const UnitShowcaseSection: React.FC<UnitShowcaseSectionProps> = ({
  sectionId,
  headingId,
  bigNumber,
  sectionNumber,
  sectionKicker,
  sectionTitle,
  sectionDescription,
  units,
  allUnitsLabel,
  highlightedNim,
  expandedUnitIds,
  forceExpandOnFilter = false,
  filterQuery = '',
  onToggleUnit,
  onExpandUnit,
  registerRef,
}) => {
  const [selectedTab, setSelectedTab] = useState<string>('all');

  if (units.length === 0) return null;

  const visibleUnits =
    selectedTab === 'all' || !units.some((u) => u.id === selectedTab)
      ? units
      : units.filter((u) => u.id === selectedTab);

  const normalizedFilter = filterQuery.trim().toLowerCase();

  return (
    <motion.section
      id={sectionId}
      aria-labelledby={headingId}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-[#CCA562]/15 py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Header with Oversized Cinzel Numeral */}
        <div className="mb-8 grid grid-cols-1 items-end gap-5 border-b border-[#CCA562]/20 pb-6 lg:grid-cols-12 sm:pb-8">
          <div className="flex items-baseline gap-4 lg:col-span-7 sm:gap-5">
            <span
              aria-hidden="true"
              className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
            >
              {bigNumber}
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                {sectionNumber} · {sectionKicker}
              </p>
              <h2
                id={headingId}
                className="mt-1 font-display text-2xl font-semibold tracking-[0.05em] text-[#F8F9FA] uppercase sm:mt-1.5 sm:text-4xl lg:text-5xl"
              >
                {sectionTitle}
              </h2>
            </div>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-5 lg:justify-self-end lg:text-right">
            {sectionDescription}
          </p>
        </div>

        {/* Minimal Editorial Underline Tabs */}
        <div
          role="tablist"
          aria-label={`${sectionTitle} unit tabs`}
          className="no-scrollbar mb-8 flex flex-nowrap items-center gap-x-5 overflow-x-auto border-b border-[#CCA562]/12 sm:mb-10 sm:gap-x-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'all'}
            onClick={() => setSelectedTab('all')}
            className={`relative shrink-0 cursor-pointer pt-1.5 pb-3 font-mono text-[10px] tracking-[0.16em] whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:text-[11px] ${
              selectedTab === 'all'
                ? 'text-[#CCA562]'
                : 'text-[#94A3B8] hover:text-[#F8F9FA]'
            }`}
          >
            {allUnitsLabel} ({units.length})
            {selectedTab === 'all' && (
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#CCA562]"
              />
            )}
          </button>

          {units.map((unit) => {
            const isActive = selectedTab === unit.id;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedTab(unit.id);
                  onExpandUnit(unit.id);
                }}
                className={`relative shrink-0 cursor-pointer pt-1.5 pb-3 font-mono text-[10px] tracking-[0.16em] whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:text-[11px] ${
                  isActive
                    ? 'text-[#CCA562]'
                    : 'text-[#94A3B8] hover:text-[#F8F9FA]'
                }`}
              >
                {unit.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#CCA562]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Unit Editorial Accordions (Collapsed by default; thin 15% gold hairline dividers) */}
        <div className="divide-y divide-[#CCA562]/15 border-y border-[#CCA562]/15">
          {visibleUnits.map((unit) => {
            const unitMembers = getUnitMembers(unit);
            const unitNameMatches =
              !normalizedFilter || unit.name.toLowerCase().includes(normalizedFilter);
            const showHead =
              unitNameMatches ||
              unit.head.name.toLowerCase().includes(normalizedFilter) ||
              unit.head.nim.toLowerCase().includes(normalizedFilter) ||
              unit.head.roleBadge.toLowerCase().includes(normalizedFilter);

            const displayedCount =
              (showHead ? 1 : 0) +
              unit.divisions.reduce(
                (acc, div) => acc + div.kadiv.length + div.wakadiv.length,
                0
              );

            const containsHighlighted = unitMembers.some(
              (m) => m.nim === highlightedNim
            );
            const isExpanded =
              forceExpandOnFilter ||
              containsHighlighted ||
              Boolean(expandedUnitIds[unit.id]);

            return (
              <div key={unit.id}>
                {/* Accordion Header */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => onToggleUnit(unit.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:gap-6 sm:py-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-x-2 font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase sm:text-[11px]">
                      <span className="shrink-0 text-[#CCA562]">{unit.code}</span>
                      <span aria-hidden="true" className="shrink-0 text-[#CCA562]/40">
                        /
                      </span>
                      <span className="truncate">{unit.focus}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase transition-colors group-hover:text-[#CCA562] sm:text-3xl">
                      {unit.name}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
                    <span className="rounded-full border border-[#CCA562]/35 bg-[#09365D]/35 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#CCA562] uppercase tabular-nums">
                      {displayedCount}{' '}
                      {displayedCount === 1 ? 'MEMBER' : 'MEMBERS'}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CCA562]/35 text-[#CCA562] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#CCA562] sm:h-10 sm:w-10 ${
                        isExpanded ? 'rotate-45 bg-[#CCA562]/14' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {/* Accordion Content with Smooth Height Transition */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={`${unit.id}-panel`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#CCA562]/12 pt-5 pb-6">
                        {/* Official Deskripsi (& Program Kerja exclusively for Departments) */}
                        {unit.programKerja && unit.programKerja.length > 0 ? (
                          <div className="mb-6 grid grid-cols-1 gap-5 border-b border-[#CCA562]/14 pb-5 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                              <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                                Deskripsi Departemen
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#F8F9FA]/85 sm:text-sm">
                                {unit.description}
                              </p>
                            </div>
                            <div className="lg:col-span-5">
                              <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                                Program Kerja Unggulan
                              </p>
                              <ul className="mt-1.5 space-y-1 text-xs text-[#94A3B8]">
                                {unit.programKerja.map((proker) => (
                                  <li
                                    key={proker}
                                    className="flex items-baseline gap-2"
                                  >
                                    <span className="text-[#CCA562]">·</span>
                                    <span>{proker}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          <div className="mb-6 border-b border-[#CCA562]/14 pb-5">
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                              Deskripsi Biro
                            </p>
                            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#F8F9FA]/85 sm:text-sm">
                              {unit.description}
                            </p>
                          </div>
                        )}

                        {/* Leadership Row */}
                        {showHead && (
                          <div className="mb-6">
                            <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase">
                              Unit Leadership · {unit.head.roleBadge}
                            </p>
                            <div className="border-t border-[#CCA562]/14">
                              <MemberRow
                                member={unit.head}
                                isHighlighted={highlightedNim === unit.head.nim}
                                registerRef={registerRef}
                              />
                            </div>
                          </div>
                        )}

                        {/* Divisions with Official Jobdesk & Member List */}
                        <div className="space-y-6 sm:space-y-8">
                          {unit.divisions.map((division) => {
                            const divMembers = [
                              ...division.kadiv,
                              ...division.wakadiv,
                            ];
                            return (
                              <div key={division.id}>
                                <div className="mb-2.5">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#CCA562] uppercase sm:text-xs sm:tracking-[0.18em]">
                                      {division.name}
                                    </h4>
                                    <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums sm:text-[11px]">
                                      {divMembers.length}{' '}
                                      {divMembers.length === 1
                                        ? 'Officer'
                                        : 'Officers'}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-[11px] leading-relaxed text-[#94A3B8] sm:text-xs">
                                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#CCA562]/85 uppercase">
                                      Jobdesk:{' '}
                                    </span>
                                    {division.jobdesk}
                                  </p>
                                </div>

                                <div className="border-t border-[#CCA562]/14">
                                  {divMembers.map((member) => (
                                    <MemberRow
                                      key={member.id}
                                      member={member}
                                      isHighlighted={
                                        highlightedNim === member.nim
                                      }
                                      registerRef={registerRef}
                                    />
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
