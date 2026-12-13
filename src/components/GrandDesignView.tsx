import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { MarqueeRibbon } from './MarqueeRibbon';
import {
  ABOUT_HIMAKA,
  ARTHA_NAVYA_PHILOSOPHY,
  FLAGSHIP_PROGRAMS,
  LOGO_ANATOMY,
  MAIN_VISION,
  STRATEGIC_MISSIONS,
  THREE_LEAPS,
} from '../data/grandDesign';

interface GrandDesignViewProps {
  onProceedToLineup: (sectionId?: string) => void;
  onOpenSearch: () => void;
}

export const GrandDesignView: React.FC<GrandDesignViewProps> = ({
  onProceedToLineup,
  onOpenSearch,
}) => {
  return (
    <div>
      {/* Preserved Existing Hero Layout */}
      <Hero
        onExploreLineup={() => onProceedToLineup()}
        onJumpToSection={(sectionId) => onProceedToLineup(sectionId)}
        onOpenSearch={onOpenSearch}
      />

      <MarqueeRibbon />

      {/* Chapter (01) — ABOUT HIMAKA & PHILOSOPHY OF ARTHA NAVYA */}
      <motion.section
        id="chapter-philosophy"
        aria-labelledby="heading-chapter-01"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="border-b border-[#CCA562]/15 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          {/* Chapter Header */}
          <div className="mb-12 grid grid-cols-1 items-end gap-5 border-b border-[#CCA562]/20 pb-8 lg:grid-cols-12">
            <div className="flex items-baseline gap-4 lg:col-span-8 sm:gap-5">
              <span
                aria-hidden="true"
                className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
              >
                01
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                  CHAPTER (01) · IDENTITY &amp; MEANING
                </p>
                <h2
                  id="heading-chapter-01"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-5xl"
                >
                  About HIMAKA &amp; Philosophy of Artha Navya
                </h2>
              </div>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-4 lg:justify-self-end lg:text-right">
              Grand Design 2026/2027 · Fondasi identitas dan nilai dasar gerakan himpunan.
            </p>
          </div>

          {/* Tentang HIMAKA IT-PLN + Filosofi Nama "Artha Navya" */}
          <div className="grid grid-cols-1 gap-10 border-b border-[#CCA562]/15 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                TENTANG HIMAKA IT-PLN
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-[0.04em] text-[#F4E6C3] uppercase sm:text-2xl">
                {ABOUT_HIMAKA.subtitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F8F9FA]/85 sm:text-base">
                {ABOUT_HIMAKA.body}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-[#CCA562]/15 lg:pl-10">
              {ARTHA_NAVYA_PHILOSOPHY.map((item) => (
                <article
                  key={item.code}
                  className="flex flex-col justify-between border-t border-[#CCA562]/25 pt-5"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#CCA562] uppercase">
                      <span>FILOSOFI {item.code}</span>
                      <span>{item.meaning}</span>
                    </div>
                    <h4 className="mt-3 font-display text-3xl font-semibold tracking-[0.06em] text-[#F8F9FA] uppercase sm:text-4xl">
                      {item.term}
                    </h4>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Anatomi Logo & Warna */}
          <div className="pt-14">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                  VISUAL IDENTITY ARCHITECTURE
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.05em] text-[#F8F9FA] uppercase sm:text-3xl">
                  Anatomi Logo &amp; Makna Warna
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase">
                4 CORE ELEMENTS
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Emblem Showcase */}
              <div className="relative flex flex-col items-center justify-center border border-[#CCA562]/20 bg-gradient-to-b from-[#09365D]/35 to-[#041022] px-6 py-10 lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-44 w-44 rotate-45 border border-[#CCA562]/15"
                />
                <img
                  src="./assets/aistudio/LOGO_66fbee31.png"
                  alt="Emblem Kabinet Artha Navya"
                  referrerPolicy="no-referrer"
                  className="relative z-10 mx-auto block h-36 w-36 object-contain drop-shadow-[0_12px_28px_rgba(204,165,98,0.28)] sm:h-44 sm:w-44"
                />
                <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase">
                  EMBLEM KABINET ARTHA NAVYA
                </p>
              </div>

              {/* 4 Logo Anatomy Breakdown */}
              <div className="divide-y divide-[#CCA562]/15 border-y border-[#CCA562]/15 lg:col-span-8">
                {LOGO_ANATOMY.map((part) => (
                  <div
                    key={part.id}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-3 sm:col-span-5">
                      {part.swatchHex ? (
                        <span
                          aria-hidden="true"
                          className="h-8 w-8 shrink-0 rounded-full border border-[#F8F9FA]/30 shadow-[0_0_16px_rgba(204,165,98,0.4)]"
                          style={{ backgroundColor: part.swatchHex }}
                        />
                      ) : (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#CCA562]/40 font-mono text-xs font-semibold text-[#CCA562]">
                          {part.symbol}
                        </span>
                      )}
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase">
                          {part.code}
                        </span>
                        <h4 className="font-display text-sm font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-base">
                          {part.title}
                        </h4>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[#94A3B8] sm:col-span-7 sm:text-sm">
                      {part.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Chapter (02) — VISION & MISSION (VISI & MISI) */}
      <motion.section
        id="chapter-vision"
        aria-labelledby="heading-chapter-02"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="border-b border-[#CCA562]/15 bg-[#09365D]/14 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          {/* Chapter Header */}
          <div className="mb-12 grid grid-cols-1 items-end gap-5 border-b border-[#CCA562]/20 pb-8 lg:grid-cols-12">
            <div className="flex items-baseline gap-4 lg:col-span-8 sm:gap-5">
              <span
                aria-hidden="true"
                className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
              >
                02
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                  CHAPTER (02) · DIRECTION &amp; PURPOSE
                </p>
                <h2
                  id="heading-chapter-02"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-5xl"
                >
                  Vision &amp; Mission (Visi &amp; Misi)
                </h2>
              </div>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-4 lg:justify-self-end lg:text-right">
              Kompas strategis seluruh program kerja dan budaya organisasi 2026/2027.
            </p>
          </div>

          {/* Visi Utama Monumental Quote */}
          <div className="border-b border-[#CCA562]/20 pb-14">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
              VISI UTAMA · KABINET ARTHA NAVYA
            </p>
            <blockquote className="mt-5 max-w-5xl font-display text-xl leading-[1.35] font-medium tracking-[0.02em] text-[#F4E6C3] sm:text-3xl lg:text-[2.15rem]">
              &ldquo;{MAIN_VISION}&rdquo;
            </blockquote>
          </div>

          {/* 4 Misi Strategis (Clean 2x2 Numbered Hairline Grid) */}
          <div className="pt-12">
            <p className="mb-8 font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
              04 MISI STRATEGIS
            </p>
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {STRATEGIC_MISSIONS.map((mission) => (
                <article
                  key={mission.num}
                  className="border-t border-[#CCA562]/20 pt-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#CCA562] tabular-nums">
                      ({mission.num})
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-xl">
                        {mission.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                        {mission.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Chapter (03) — THREE LEAPS OF INNOVATION & FLAGSHIP PROGRAMS */}
      <motion.section
        id="chapter-leaps"
        aria-labelledby="heading-chapter-03"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="border-b border-[#CCA562]/15 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          {/* Chapter Header */}
          <div className="mb-12 grid grid-cols-1 items-end gap-5 border-b border-[#CCA562]/20 pb-8 lg:grid-cols-12">
            <div className="flex items-baseline gap-4 lg:col-span-8 sm:gap-5">
              <span
                aria-hidden="true"
                className="font-display text-4xl leading-none font-bold text-[#CCA562]/35 select-none sm:text-7xl"
              >
                03
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                  CHAPTER (03) · STRUCTURAL TRANSFORMATION
                </p>
                <h2
                  id="heading-chapter-03"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-5xl"
                >
                  Three Leaps &amp; Flagship Programs
                </h2>
              </div>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed tracking-wide text-[#94A3B8] uppercase sm:text-xs lg:col-span-4 lg:justify-self-end lg:text-right">
              Tiga lompatan pembaruan ekosistem kerja dan program unggulan kabinet.
            </p>
          </div>

          {/* Tiga Lompatan Besar Artha Navya */}
          <div className="mb-16">
            <p className="mb-6 font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
              TIGA LOMPATAN BESAR ARTHA NAVYA
            </p>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {THREE_LEAPS.map((leap) => (
                <article
                  key={leap.num}
                  className="flex flex-col justify-between border-t border-[#CCA562]/30 pt-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#CCA562] uppercase">
                      <span>LEAP {leap.num}</span>
                      <span className="text-[#94A3B8]">{leap.tagline}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-2xl">
                      {leap.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                    {leap.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Program Unggulan */}
          <div className="border-t border-[#CCA562]/20 pt-14">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                  PROGRAM UNGGULAN KABINET
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[0.05em] text-[#F8F9FA] uppercase sm:text-3xl">
                  Flagship Initiatives
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase">
                IMPACT ACCELERATORS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {FLAGSHIP_PROGRAMS.map((program) => (
                <article
                  key={program.code}
                  className="flex flex-col justify-between border border-[#CCA562]/25 bg-[#09365D]/20 p-6 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#CCA562] uppercase">
                        {program.code}
                      </span>
                      <span className="rounded-full border border-[#CCA562]/40 bg-[#041022]/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#CCA562] uppercase">
                        {program.badge}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-semibold tracking-[0.04em] text-[#F4E6C3] uppercase sm:text-3xl">
                      {program.title}
                    </h4>
                    <p className="mt-3 text-xs leading-relaxed text-[#F8F9FA]/85 sm:text-sm">
                      {program.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#CCA562]/18 pt-5">
                    {program.pillars.map((pillar) => (
                      <li
                        key={pillar}
                        className="flex items-baseline gap-2.5 text-xs text-[#94A3B8]"
                      >
                        <span className="font-mono text-[#CCA562]">✦</span>
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom Transition Banner to View 2 */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#CCA562]/30 bg-gradient-to-r from-[#09365D]/45 via-[#041022] to-[#041022] p-6 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#CCA562] uppercase sm:text-[11px]">
                NEXT MODULE · DIRECTORY 2026/2027
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-[0.04em] text-[#F8F9FA] uppercase sm:text-3xl">
                Meet All 56 Informatics Stewards
              </h3>
              <p className="mt-1.5 text-xs text-[#94A3B8] sm:text-sm">
                Jelajahi struktur lengkap, deskripsi bidang, program kerja, jobdesk divisi, dan direktori NIM Kabinet Artha Navya.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onProceedToLineup()}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#CCA562] px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#041022] uppercase transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562]"
            >
              <span>PROCEED TO 02. FULL LINEUP (56 STEWARDS)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
