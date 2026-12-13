import React from 'react';
import { Search } from 'lucide-react';
import { AppView } from './Navbar';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onSelectView: (view: AppView) => void;
  onJumpToRosterSection: (sectionId: string) => void;
  onOpenSearch: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectView,
  onJumpToRosterSection,
  onOpenSearch,
}) => {
  return (
    <footer className="relative overflow-hidden border-t border-[#CCA562]/20 bg-[#041022] pt-16 pb-12 sm:pt-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Monumental Editorial Closing Statement */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#CCA562]/18 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#CCA562] uppercase">
              (MANDATE) · HIMAKA IT-PLN
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[0.05em] text-[#F4E6C3] uppercase sm:text-5xl lg:text-6xl"
            >
              THE LINEUP IS LOCKED. KABINET ARTHA NAVYA 2026/2027.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-[#CCA562] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#041022] uppercase transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>FIND YOUR NIM</span>
          </button>
        </div>

        {/* 3-Column Editorial Footer Directory (Matching Novak Footer Rhythm) */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Emblems */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="./assets/aistudio/himaka_no_bg_8292aaaf.png"
                alt="HIMAKA IT-PLN Emblem"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain drop-shadow-[0_0_12px_rgba(204,165,98,0.22)] sm:h-11"
              />
              <img
                src="./assets/aistudio/LOGO_66fbee31.png"
                alt="Kabinet Artha Navya Gold Emblem"
                referrerPolicy="no-referrer"
                className="h-12 w-12 object-contain"
              />
              <div className="border-l border-[#CCA562]/25 pl-4">
                <p className="font-display text-sm font-semibold tracking-[0.14em] text-[#F8F9FA] uppercase">
                  Institut Teknologi PLN
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Himpunan Mahasiswa Teknik Informatika
                </p>
              </div>
            </div>
          </div>

          {/* Platform & Lineup Index Links */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#CCA562] uppercase">
              Platform Index
            </p>
            <ul className="mt-4 space-y-2.5 text-xs tracking-wider text-[#94A3B8] uppercase">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectView('grand-design')}
                  className="cursor-pointer transition-colors hover:text-[#F8F9FA]"
                >
                  (01) Grand Design
                </button>
              </li>
              {[
                { id: 'section-executive', label: '(01) Executive Board' },
                { id: 'section-sekben', label: '(02) Sekben' },
                { id: 'section-departments', label: '(03) Departments' },
                { id: 'section-bureaus', label: '(04) Bureaus' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToRosterSection(link.id)}
                    className="cursor-pointer transition-colors hover:text-[#F8F9FA]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#CCA562] uppercase">
              Official Channels
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#94A3B8]">
              Connect with HIMAKA IT-PLN across official social and documentation
              platforms.
            </p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFA349]/15 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#94A3B8] uppercase">
          <span>© 2026/2027 HIMAKA IT-PLN · KABINET ARTHA NAVYA</span>
          <span className="tabular-nums">56 VERIFIED STEWARDS</span>
        </div>
      </div>
    </footer>
  );
};
