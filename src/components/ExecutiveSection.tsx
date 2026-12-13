import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Member } from '../data/lineup';
import { EXECUTIVE_AND_SEKBEN_META } from '../data/grandDesign';
import { MemberRow } from './MemberRow';

interface ExecutiveSectionProps {
  executiveMembers: Member[];
  sekbenMembers: Member[];
  highlightedNim: string | null;
  expandedUnitIds: Record<string, boolean>;
  forceExpandOnFilter?: boolean;
  onToggleUnit: (unitId: string) => void;
  registerRef: (nim: string, el: HTMLElement | null) => void;
}

export const ExecutiveSection: React.FC<ExecutiveSectionProps> = ({
  executiveMembers,
  sekbenMembers,
  highlightedNim,
  expandedUnitIds,
  forceExpandOnFilter = false,
  onToggleUnit,
  registerRef,
}) => {
  const execExpanded =
    forceExpandOnFilter ||
    Boolean(expandedUnitIds['pimpinan-umum']) ||
    executiveMembers.some((m) => m.nim === highlightedNim);

  const sekbenExpanded =
    forceExpandOnFilter ||
    Boolean(expandedUnitIds['sekben']) ||
    sekbenMembers.some((m) => m.nim === highlightedNim);

  const execMeta = EXECUTIVE_AND_SEKBEN_META['pimpinan-umum'];
  const sekbenMeta = EXECUTIVE_AND_SEKBEN_META.sekben;

  return (
    <>
      {executiveMembers.length > 0 && (
        <section
          id="section-executive"
          aria-labelledby="heading-executive"
          className="border-b border-[#CCA562]/15 py-10 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
            {/* Editorial Section Header with Oversized Cinzel Numeral */}
            <div className="mb-8 grid grid-cols-1 items-end gap-5 pb-4 lg:grid-cols-12">
              <div className="flex items-baseline gap-4 lg:col-span-7 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
                >
                  01
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                    (01) · Cabinet Leadership
                  </p>
                  <h2
                    id="heading-executive"
                    className="mt-1 font-display text-2xl font-semibold tracking-[0.05em] text-[#F8F9FA] uppercase sm:mt-1.5 sm:text-4xl lg:text-5xl"
                  >
                    Executive Board
                  </h2>
                </div>
              </div>
              <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-5 lg:justify-self-end lg:text-right">
                Strategic mandate steering Kabinet Artha Navya across governance,
                external representation, and informatics vision.
              </p>
            </div>

            {/* Single Expandable Editorial Accordion Row */}
            <div className="border-y border-[#CCA562]/15">
              <button
                type="button"
                aria-expanded={execExpanded}
                onClick={() => onToggleUnit('pimpinan-umum')}
                className="group flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:gap-6 sm:py-6"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase sm:text-[11px]">
                    01 / PIMPINAN UMUM
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase transition-colors group-hover:text-[#CCA562] sm:text-3xl">
                    Pimpinan Umum
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
                  <span className="inline-flex rounded-full border border-[#CCA562]/35 bg-[#09365D]/35 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#CCA562] uppercase tabular-nums">
                    {executiveMembers.length}{' '}
                    {executiveMembers.length === 1 ? 'MEMBER' : 'MEMBERS'}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CCA562]/35 text-[#CCA562] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#CCA562] sm:h-10 sm:w-10 ${
                      execExpanded ? 'rotate-45 bg-[#CCA562]/14' : ''
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {execExpanded && (
                  <motion.div
                    key="exec-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#CCA562]/14 pt-5 pb-5">
                      {/* Official Unit Blueprint: Deskripsi, Program Kerja & Jobdesk */}
                      <div className="mb-6 grid grid-cols-1 gap-5 border-b border-[#CCA562]/14 pb-5 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Deskripsi Unit
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F8F9FA]/85 sm:text-sm">
                            {execMeta.description}
                          </p>
                        </div>
                        <div className="lg:col-span-4">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Mandat &amp; Jobdesk Inti
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                            {execMeta.jobdesk}
                          </p>
                        </div>
                        <div className="lg:col-span-3">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Program Kerja Utama
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-[#94A3B8]">
                            {execMeta.programKerja.map((proker) => (
                              <li key={proker} className="flex items-baseline gap-2">
                                <span className="text-[#CCA562]">·</span>
                                <span>{proker}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="border-t border-[#CCA562]/14">
                        {executiveMembers.map((member) => (
                          <MemberRow
                            key={member.id}
                            member={member}
                            size="monumental"
                            isHighlighted={highlightedNim === member.nim}
                            registerRef={registerRef}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {sekbenMembers.length > 0 && (
        <section
          id="section-sekben"
          aria-labelledby="heading-sekben"
          className="border-b border-[#CCA562]/15 py-10 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
            {/* Editorial Section Header */}
            <div className="mb-8 grid grid-cols-1 items-end gap-5 pb-4 lg:grid-cols-12">
              <div className="flex items-baseline gap-4 lg:col-span-7 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
                >
                  02
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                    (02) · Secretariat &amp; Treasury
                  </p>
                  <h2
                    id="heading-sekben"
                    className="mt-1 font-display text-2xl font-semibold tracking-[0.05em] text-[#F8F9FA] uppercase sm:mt-1.5 sm:text-4xl lg:text-5xl"
                  >
                    General Secretariat
                  </h2>
                </div>
              </div>
              <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-5 lg:justify-self-end lg:text-right">
                Administrative backbone and fiscal stewardship ensuring archival
                precision and treasury accountability.
              </p>
            </div>

            {/* Single Expandable Editorial Accordion Row */}
            <div className="border-y border-[#CCA562]/15">
              <button
                type="button"
                aria-expanded={sekbenExpanded}
                onClick={() => onToggleUnit('sekben')}
                className="group flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:gap-6 sm:py-6"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase sm:text-[11px]">
                    02 / SEKRETARIS &amp; BENDAHARA
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase transition-colors group-hover:text-[#CCA562] sm:text-3xl">
                    Sekretaris &amp; Bendahara
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
                  <span className="inline-flex rounded-full border border-[#CCA562]/35 bg-[#09365D]/35 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#CCA562] uppercase tabular-nums">
                    {sekbenMembers.length}{' '}
                    {sekbenMembers.length === 1 ? 'MEMBER' : 'MEMBERS'}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CCA562]/35 text-[#CCA562] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#CCA562] sm:h-10 sm:w-10 ${
                      sekbenExpanded ? 'rotate-45 bg-[#CCA562]/14' : ''
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {sekbenExpanded && (
                  <motion.div
                    key="sekben-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#CCA562]/14 pt-5 pb-5">
                      {/* Official Unit Blueprint: Deskripsi, Program Kerja & Jobdesk */}
                      <div className="mb-6 grid grid-cols-1 gap-5 border-b border-[#CCA562]/14 pb-5 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Deskripsi Unit
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#F8F9FA]/85 sm:text-sm">
                            {sekbenMeta.description}
                          </p>
                        </div>
                        <div className="lg:col-span-4">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Jobdesk Administrasi &amp; Keuangan
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                            {sekbenMeta.jobdesk}
                          </p>
                        </div>
                        <div className="lg:col-span-3">
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                            Program Kerja Utama
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-[#94A3B8]">
                            {sekbenMeta.programKerja.map((proker) => (
                              <li key={proker} className="flex items-baseline gap-2">
                                <span className="text-[#CCA562]">·</span>
                                <span>{proker}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="border-t border-[#CCA562]/14">
                        {sekbenMembers.map((member) => (
                          <MemberRow
                            key={member.id}
                            member={member}
                            isHighlighted={highlightedNim === member.nim}
                            registerRef={registerRef}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
