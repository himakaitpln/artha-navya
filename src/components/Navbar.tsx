import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { SocialLinks } from './SocialLinks';

export type AppView = 'grand-design' | 'full-lineup';

interface NavbarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onOpenSearch: () => void;
}

const ACTIVE_OVERLAY_PAGES: {
  view: AppView;
  num: string;
  label: string;
  meta: string;
}[] = [
  {
    view: 'grand-design',
    num: '01',
    label: 'Grand Design',
    meta: 'Philosophy · Vision · Three Leaps',
  },
  {
    view: 'full-lineup',
    num: '02',
    label: 'Full Lineup 26/27',
    meta: '56 Verified Stewards',
  },
];

const COMING_SOON_SLOTS = [
  { num: '03', label: 'RuangKarya Hub', meta: 'LPPM & Cross-Batch Teams' },
  { num: '04', label: 'Career Blueprint', meta: 'Alumni & Industry Synergy' },
  { num: '05', label: 'Student Advocacy', meta: 'Aspiration & Welfare Desk' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onSelectView,
  onOpenSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showMobileQuickBar, setShowMobileQuickBar] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setShowMobileQuickBar(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    onSelectView('grand-design');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full overflow-x-clip border-b border-[#CCA562]/15 bg-[#041022]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-3.5 sm:gap-4 sm:px-8 lg:px-12">
          {/* Left: HIMAKA Emblem + ARTHA NAVYA */}
          <a
            href="#top"
            onClick={handleBrandClick}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCA562] sm:gap-3"
            aria-label="ARTHA NAVYA — Overview Grand Design"
          >
            <img
              src="./assets/aistudio/himaka_no_bg_8292aaaf.png"
              alt="HIMAKA IT-PLN Emblem"
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain drop-shadow-[0_0_10px_rgba(204,165,98,0.22)] sm:h-8"
            />
            <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#F8F9FA] uppercase sm:text-base sm:tracking-[0.2em]">
              ARTHA NAVYA
            </span>
          </a>

          {/* Center intentionally open/clean to preserve Novak editorial breathing room */}

          {/* Right: Sleek Gold SEARCH NIM Pill + Minimalist MENU Button */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenSearch();
              }}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#CCA562] px-3 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#041022] uppercase transition-all duration-200 hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562] sm:h-9 sm:gap-2 sm:px-5 sm:text-[11px] sm:tracking-[0.14em]"
            >
              <Search className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>SEARCH NIM</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#CCA562]/35 bg-[#041022]/60 px-3 font-mono text-[10px] font-medium tracking-[0.12em] whitespace-nowrap text-[#F8F9FA] uppercase transition-colors hover:border-[#CCA562] hover:text-[#CCA562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562] sm:h-9 sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.16em]"
            >
              <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
              {menuOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Novak-Style Editorial MENU Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="editorial-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Kabinet Artha Navya Editorial Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto border-t border-[#CCA562]/20 bg-[#041022]/97 backdrop-blur-xl"
          >
            <div className="mx-auto flex min-h-full max-w-[1400px] flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Left: Active Pages + Coming Soon Modular Slots */}
                <div className="lg:col-span-8">
                  <p className="mb-3.5 font-mono text-[11px] tracking-[0.22em] text-[#CCA562] uppercase sm:mb-5">
                    (INDEX) · PLATFORM MODULES
                  </p>
                  <div className="divide-y divide-[#CCA562]/15 border-y border-[#CCA562]/15">
                    {ACTIVE_OVERLAY_PAGES.map((page) => {
                      const isCurrent = activeView === page.view;
                      return (
                        <button
                          key={page.view}
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onSelectView(page.view);
                          }}
                          className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-[#09365D]/25 sm:py-6"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-8">
                            <span className="font-mono text-xs tracking-[0.2em] text-[#CCA562] tabular-nums">
                              {page.num}
                            </span>
                            <div>
                              <span
                                className={`block font-display text-2xl font-semibold tracking-[0.04em] uppercase transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#CCA562] sm:text-4xl ${
                                  isCurrent ? 'text-[#CCA562]' : 'text-[#F8F9FA]'
                                }`}
                              >
                                {page.label}
                              </span>
                              <span className="mt-1 block font-mono text-[10px] tracking-[0.16em] text-[#94A3B8] uppercase">
                                {page.meta}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {isCurrent && (
                              <span className="hidden rounded-full border border-[#CCA562]/45 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#CCA562] uppercase sm:inline-block">
                                ACTIVE
                              </span>
                            )}
                            <ArrowUpRight
                              className="h-5 w-5 text-[#94A3B8] transition-colors group-hover:text-[#CCA562]"
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}

                    {/* Modular Future-Ready Coming Soon Slots */}
                    {COMING_SOON_SLOTS.map((slot) => (
                      <div
                        key={slot.num}
                        aria-disabled="true"
                        className="flex items-center justify-between gap-4 py-3.5 opacity-55 select-none sm:py-5"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-8">
                          <span className="font-mono text-xs tracking-[0.2em] text-[#94A3B8] tabular-nums">
                            {slot.num}
                          </span>
                          <div>
                            <span className="block font-display text-lg font-medium tracking-[0.04em] text-[#94A3B8] uppercase sm:text-2xl">
                              {slot.label}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] tracking-[0.15em] text-[#94A3B8]/80 uppercase">
                              {slot.meta}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#94A3B8]/30 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.18em] text-[#94A3B8] uppercase">
                          COMING SOON
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Institutional Mandate, Quick Search & Social SVG Links */}
                <div className="flex flex-col justify-between border-t border-[#CCA562]/15 pt-5 sm:pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] text-[#CCA562] uppercase">
                      MANDATE ©2026/2027
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8] sm:mt-4 sm:text-sm">
                      Official editorial platform for Kabinet Artha Navya —
                      Himpunan Mahasiswa Teknik Informatika, Institut Teknologi PLN.
                      Built for competence escalation, transparency, and impact.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenSearch();
                      }}
                      className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full bg-[#CCA562] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#041022] uppercase transition-colors hover:bg-[#F8F9FA] sm:mt-6"
                    >
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Instant NIM Search</span>
                    </button>
                  </div>

                  <div className="mt-6 border-t border-[#CCA562]/15 pt-5 sm:mt-10 sm:pt-6">
                    <p className="font-mono text-xs tracking-[0.18em] text-[#F8F9FA] uppercase">
                      HIMAKA IT-PLN
                    </p>
                    <SocialLinks className="mt-3" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Quick-Switcher Pill (appears on scroll, keeps top header uncluttered) */}
      <AnimatePresence>
        {showMobileQuickBar && !menuOpen && (
          <motion.nav
            key="mobile-floating-switcher"
            aria-label="Mobile Quick View Switcher"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 md:hidden"
          >
            <div className="inline-flex items-center gap-1 rounded-full border border-[#CCA562]/40 bg-[#041022]/92 p-1 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => onSelectView('grand-design')}
                aria-current={activeView === 'grand-design' ? 'page' : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors ${
                  activeView === 'grand-design'
                    ? 'bg-[#CCA562] font-semibold text-[#041022]'
                    : 'text-[#94A3B8] hover:text-[#F8F9FA]'
                }`}
              >
                01. Grand Design
              </button>
              <button
                type="button"
                onClick={() => onSelectView('full-lineup')}
                aria-current={activeView === 'full-lineup' ? 'page' : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors ${
                  activeView === 'full-lineup'
                    ? 'bg-[#CCA562] font-semibold text-[#041022]'
                    : 'text-[#94A3B8] hover:text-[#F8F9FA]'
                }`}
              >
                02. Full Lineup (56)
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
