import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { SocialLinks } from './SocialLinks';

interface HeroProps {
  onExploreLineup: () => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenSearch: () => void;
}

interface DeckCard {
  id: string;
  sectionId?: string;
  action?: 'search';
  code: string;
  title: string;
  subtitle: string;
  count: string;
  baseRotate: number;
  baseX: number;
  baseY: number;
  hoverRotate: number;
  hoverX: number;
  hoverY: number;
  mobileRotate: number;
  mobileX: number;
  mobileY: number;
  mobileHoverRotate: number;
  mobileHoverX: number;
  mobileHoverY: number;
  zIndex: number;
  isCenter?: boolean;
}

const DECK_CARDS: DeckCard[] = [
  {
    id: 'deck-exec',
    sectionId: 'section-executive',
    code: '01',
    title: 'Executive',
    subtitle: 'Pimpinan Umum',
    count: '02 Stewards',
    baseRotate: -15,
    baseX: -148,
    baseY: 28,
    hoverRotate: -20,
    hoverX: -190,
    hoverY: 22,
    mobileRotate: -11,
    mobileX: -116,
    mobileY: 18,
    mobileHoverRotate: -13,
    mobileHoverX: -132,
    mobileHoverY: 14,
    zIndex: 10,
  },
  {
    id: 'deck-sekben',
    sectionId: 'section-sekben',
    code: '02',
    title: 'Sekben',
    subtitle: 'Secretariat & Treasury',
    count: '06 Stewards',
    baseRotate: -7,
    baseX: -74,
    baseY: 10,
    hoverRotate: -10,
    hoverX: -98,
    hoverY: 6,
    mobileRotate: -5,
    mobileX: -58,
    mobileY: 7,
    mobileHoverRotate: -7,
    mobileHoverX: -72,
    mobileHoverY: 4,
    zIndex: 20,
  },
  {
    id: 'deck-center',
    action: 'search',
    code: '56',
    title: 'Artha Navya',
    subtitle: 'Kabinet 2026/2027',
    count: 'Tap to Search NIM',
    baseRotate: 0,
    baseX: 0,
    baseY: 0,
    hoverRotate: 0,
    hoverX: 0,
    hoverY: -10,
    mobileRotate: 0,
    mobileX: 0,
    mobileY: 0,
    mobileHoverRotate: 0,
    mobileHoverX: 0,
    mobileHoverY: -8,
    zIndex: 30,
    isCenter: true,
  },
  {
    id: 'deck-depts',
    sectionId: 'section-departments',
    code: '03',
    title: 'Departments',
    subtitle: '4 Core Pillars',
    count: '30 Stewards',
    baseRotate: 7,
    baseX: 74,
    baseY: 10,
    hoverRotate: 10,
    hoverX: 98,
    hoverY: 6,
    mobileRotate: 5,
    mobileX: 58,
    mobileY: 7,
    mobileHoverRotate: 7,
    mobileHoverX: 72,
    mobileHoverY: 4,
    zIndex: 20,
  },
  {
    id: 'deck-bureaus',
    sectionId: 'section-bureaus',
    code: '04',
    title: 'Bureaus',
    subtitle: 'Media · Asset · Business',
    count: '18 Stewards',
    baseRotate: 15,
    baseX: 148,
    baseY: 28,
    hoverRotate: 20,
    hoverX: 190,
    hoverY: 22,
    mobileRotate: 11,
    mobileX: 116,
    mobileY: 18,
    mobileHoverRotate: 13,
    mobileHoverX: 132,
    mobileHoverY: 14,
    zIndex: 10,
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExploreLineup,
  onJumpToSection,
  onOpenSearch,
}) => {
  const [deckHovered, setDeckHovered] = useState(false);
  const [activeMobileCardId, setActiveMobileCardId] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobileViewport(e.matches);
      if (!e.matches) setActiveMobileCardId(null);
    };
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDeckFanned =
    deckHovered || (isMobileViewport && activeMobileCardId !== null);

  const handleDeckTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobileViewport) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleDeckTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobileViewport || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 36) return;

    const currentIdx = DECK_CARDS.findIndex((c) => c.id === activeMobileCardId);
    const baseIdx = currentIdx === -1 ? 2 : currentIdx;
    const nextIdx =
      deltaX < 0
        ? Math.min(DECK_CARDS.length - 1, baseIdx + 1)
        : Math.max(0, baseIdx - 1);
    setActiveMobileCardId(DECK_CARDS[nextIdx].id);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-x-hidden overflow-y-hidden border-b border-[#CFA349]/15 pt-5 pb-10 sm:pt-7 sm:pb-10 lg:pb-12"
    >
      {/* Silky Liquid Velvet Radial Wave & Golden Light-Streak Shader Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#041022]"
      >
        {/* Base Deep Midnight Radial Glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 50% 42%, rgba(9, 54, 93, 0.85) 0%, rgba(4, 16, 34, 0.98) 72%, #041022 100%)',
          }}
        />
        {/* Warm Bronze / Ochre Silk Waves */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="novak-silk-wave absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <radialGradient id="silkGlowA" cx="25%" cy="20%" r="75%">
              <stop offset="0%" stopColor="#CFA349" stopOpacity="0.48" />
              <stop offset="40%" stopColor="#975B0E" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#041022" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="silkGlowB" cx="78%" cy="62%" r="70%">
              <stop offset="0%" stopColor="#CFA349" stopOpacity="0.38" />
              <stop offset="45%" stopColor="#09365D" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#041022" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="streakGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#CFA349" stopOpacity="0" />
              <stop offset="35%" stopColor="#CFA349" stopOpacity="0.52" />
              <stop offset="65%" stopColor="#975B0E" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#041022" stopOpacity="0" />
            </linearGradient>
            <filter id="velvetBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="46" />
            </filter>
            <filter id="streakBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          {/* Soft volumetric liquid folds */}
          <ellipse
            cx="290"
            cy="240"
            rx="540"
            ry="320"
            transform="rotate(-18 290 240)"
            fill="url(#silkGlowA)"
            filter="url(#velvetBlur)"
          />
          <ellipse
            cx="1090"
            cy="520"
            rx="620"
            ry="360"
            transform="rotate(24 1090 520)"
            fill="url(#silkGlowB)"
            filter="url(#velvetBlur)"
          />

          {/* Sweeping golden silk light ribbons */}
          <path
            d="M -120 360 C 260 120, 620 420, 980 180 C 1220 20, 1420 120, 1580 40"
            fill="none"
            stroke="url(#streakGold)"
            strokeWidth="12"
            filter="url(#streakBlur)"
          />
          <path
            d="M -80 640 C 310 470, 560 70, 1020 240 C 1280 330, 1410 490, 1560 440"
            fill="none"
            stroke="url(#streakGold)"
            strokeWidth="7"
            filter="url(#streakBlur)"
            opacity="0.8"
          />
          <path
            d="M 120 -60 C 380 260, 160 660, 540 940"
            fill="none"
            stroke="url(#streakGold)"
            strokeWidth="16"
            filter="url(#velvetBlur)"
            opacity="0.55"
          />
          <path
            d="M 940 -40 C 1100 320, 820 620, 1340 930"
            fill="none"
            stroke="url(#streakGold)"
            strokeWidth="10"
            filter="url(#streakBlur)"
            opacity="0.65"
          />
        </svg>

        {/* Vignette at bottom to anchor typography cleanly */}
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'linear-gradient(to top, rgba(4, 16, 34, 0.94) 0%, rgba(4, 16, 34, 0) 100%)',
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-12">
        {/* Top Micro-Metadata Row (3 Spaced-Out Micro-Labels) */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#F8F9FA]/80 uppercase sm:text-[11px]">
          <span>(MANDATE) ©2026/2027</span>
          <span className="hidden text-center md:inline">
            INFORMATICS · EXECUTIVE · LINEUP
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CFA349]/40 bg-[#041022]/55 px-3 py-1 text-[10px] tracking-[0.18em] text-[#F8F9FA] backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#CFA349]"
            />
            <span>56 VERIFIED STEWARDS</span>
          </span>
        </div>

        {/* Monumental Full-Width Display Headline + Centerpiece Interactive Emblem Deck */}
        <div className="my-auto flex flex-col items-center pt-5 pb-4 text-center sm:pt-7 sm:pb-6">
          <h1 className="w-full font-display text-4xl leading-[1.02] font-bold tracking-[0.06em] text-[#F4E6C3] uppercase select-none drop-shadow-[0_12px_40px_rgba(4,16,34,0.7)] sm:text-5xl sm:leading-[0.98] md:text-[clamp(4.4rem,10vw,9.4rem)] md:leading-[0.92]">
            ARTHA NAVYA
          </h1>

          {/* Gold Pill Tag Above Fanned Deck */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#CFA349] px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#041022] uppercase shadow-[0_8px_24px_rgba(207,163,73,0.28)] transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA349] sm:mt-5"
          >
            <span aria-hidden="true">✦</span>
            <span>THE 56 LINEUP</span>
          </button>

          {/* Interactive 5-Card Fanned Emblem Deck (Desktop Hover + Mobile Tap & Swipe) */}
          <div
            onMouseEnter={() => setDeckHovered(true)}
            onMouseLeave={() => setDeckHovered(false)}
            onTouchStart={handleDeckTouchStart}
            onTouchEnd={handleDeckTouchEnd}
            className="relative mt-4 flex h-[238px] w-full max-w-[540px] touch-pan-y items-center justify-center sm:mt-5 sm:h-[260px]"
          >
            {DECK_CARDS.map((card) => {
              const isMobileActive =
                isMobileViewport && activeMobileCardId === card.id;
              const targetX = isMobileViewport
                ? isDeckFanned
                  ? card.mobileHoverX
                  : card.mobileX
                : isDeckFanned
                  ? card.hoverX
                  : card.baseX;
              const targetY = isMobileViewport
                ? isDeckFanned
                  ? card.mobileHoverY
                  : card.mobileY
                : isDeckFanned
                  ? card.hoverY
                  : card.baseY;
              const targetRotate = isMobileViewport
                ? isDeckFanned
                  ? card.mobileHoverRotate
                  : card.mobileRotate
                : isDeckFanned
                  ? card.hoverRotate
                  : card.baseRotate;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    if (isMobileViewport && activeMobileCardId !== card.id) {
                      setActiveMobileCardId(card.id);
                      return;
                    }
                    if (card.action === 'search') {
                      setActiveMobileCardId(null);
                      onOpenSearch();
                    } else if (card.sectionId) {
                      setActiveMobileCardId(null);
                      onJumpToSection(card.sectionId);
                    }
                  }}
                  initial={false}
                  animate={{
                    x: targetX,
                    y: isMobileActive ? targetY - 14 : targetY,
                    rotate: isMobileActive ? targetRotate * 0.65 : targetRotate,
                    scale: isMobileActive ? 1.05 : 1,
                  }}
                  whileHover={{
                    y: targetY - 14,
                    scale: 1.03,
                    zIndex: 40,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  style={{ zIndex: isMobileActive ? 45 : card.zIndex }}
                  aria-label={
                    card.isCenter
                      ? 'Kabinet Artha Navya Emblem — Open NIM Search'
                      : `Jump to (${card.code}) ${card.title}`
                  }
                  className={`absolute flex cursor-pointer flex-col items-stretch justify-between overflow-hidden rounded-xl border p-3 shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562] ${
                    card.isCenter
                      ? 'h-[212px] w-44 border-[#CCA562] bg-gradient-to-b from-[#09365D] via-[#041022] to-[#041022] text-center md:h-[228px] md:w-[174px] md:p-4'
                      : `h-[168px] w-[114px] bg-gradient-to-b from-[#09365D]/95 to-[#041022] text-left hover:border-[#CCA562] md:h-[212px] md:w-[158px] md:p-4 ${
                          isMobileActive
                            ? 'border-[#CCA562] shadow-[0_20px_44px_rgba(204,165,98,0.28)]'
                            : 'border-[#CCA562]/55'
                        }`
                  }`}
                >
                  {card.isCenter ? (
                    <>
                      <div className="flex w-full items-center justify-between font-mono text-[9px] tracking-[0.18em] text-[#CCA562] uppercase">
                        <span>IT-PLN</span>
                        <span>26/27</span>
                      </div>
                      <div className="relative mx-auto my-auto flex w-full flex-1 items-center justify-center p-2">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-1/2 h-22 w-22 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#CCA562]/25 sm:h-26 sm:w-26"
                        />
                        <img
                          src="./assets/aistudio/LOGO_66fbee31.png"
                          alt="Kabinet Artha Navya Gold Emblem"
                          referrerPolicy="no-referrer"
                          className="relative z-10 mx-auto block h-22 w-22 object-contain drop-shadow-[0_6px_18px_rgba(204,165,98,0.35)] sm:h-26 sm:w-26"
                        />
                      </div>
                      <div className="w-full border-t border-[#CCA562]/25 pt-2 text-center">
                        <p className="font-display text-[10px] font-semibold tracking-[0.18em] text-[#F8F9FA] uppercase">
                          {card.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[9px] text-[#CCA562]">
                          {card.count}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Architectural diamond motif */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 text-[#CFA349]/15"
                        fill="none"
                      >
                        <polygon
                          points="50,5 95,50 50,95 5,50"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <polygon
                          points="50,20 80,50 50,80 20,50"
                          stroke="currentColor"
                          strokeWidth="0.9"
                        />
                      </svg>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-widest text-[#CFA349]">
                          ({card.code})
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rotate-45 bg-[#CFA349]/70"
                        />
                      </div>
                      <div className="my-auto">
                        <p className="font-display text-sm font-semibold tracking-[0.06em] text-[#F8F9FA] uppercase sm:text-base">
                          {card.title}
                        </p>
                        <p className="mt-1 text-[10px] leading-snug text-[#94A3B8]">
                          {card.subtitle}
                        </p>
                      </div>
                      <div className="border-t border-[#CCA562]/20 pt-2 font-mono text-[9px] tracking-wider text-[#CCA562] uppercase">
                        {isMobileActive ? 'TAP AGAIN →' : card.count}
                      </div>
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>

          {isMobileViewport && activeMobileCardId && (
            <button
              type="button"
              onClick={() => setActiveMobileCardId(null)}
              className="mt-2 font-mono text-[9px] tracking-[0.2em] text-[#94A3B8] uppercase underline underline-offset-4"
            >
              Reset Deck
            </button>
          )}
        </div>

        {/* Asymmetric Bottom Hero Corners (Vertical Stack on Mobile, Corners on Desktop) */}
        <div className="mt-6 grid grid-cols-1 items-end gap-7 pt-3 md:mt-4 md:grid-cols-12 md:gap-8 md:pt-4">
          {/* Bottom-Left Block */}
          <div className="md:col-span-5 lg:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-[#CFA349] uppercase sm:text-base">
              HIMAKA IT-PLN
            </h2>
            <p className="mt-2 max-w-sm text-[11px] leading-relaxed tracking-[0.08em] text-[#F8F9FA]/85 uppercase sm:text-xs">
              THE OFFICIAL ARCHITECTURAL ROSTER OF HIMPUNAN MAHASISWA TEKNIK
              INFORMATIKA — CABINET ARTHA NAVYA.
            </p>
            <SocialLinks className="mt-3.5" />
          </div>

          {/* Center Spacer */}
          <div className="hidden md:col-span-2 md:block lg:col-span-4" />

          {/* Bottom-Right Block */}
          <div className="flex flex-col items-start md:col-span-5 md:items-end md:text-right lg:col-span-4">
            <p className="max-w-xs text-[11px] leading-relaxed tracking-[0.08em] text-[#F8F9FA]/85 uppercase sm:text-xs">
              FIFTY-SIX INFORMATICS STEWARDS UNITED IN PURPOSE, STRUCTURE, AND
              IMPACT.
            </p>

            <div className="mt-4 flex items-center">
              <button
                type="button"
                onClick={onExploreLineup}
                aria-label="Scroll to roster"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#CFA349]/50 text-[#CFA349] transition-colors hover:border-[#CFA349] hover:bg-[#CFA349]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA349]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreLineup}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-[#CFA349] px-5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#041022] uppercase transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA349]"
              >
                EXPLORE LINEUP
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-bold tracking-tight text-[#CFA349] tabular-nums sm:text-3xl">
                56
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase">
                VERIFIED MEMBERS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
