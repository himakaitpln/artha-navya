import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FilterCategory, Member } from './data/lineup';
import {
  createInitialAccordionState,
  expandUnitForMember,
  toggleAccordionUnit,
} from './utils/searchAndFilter';
import { AppView, Navbar } from './components/Navbar';
import { GrandDesignView } from './components/GrandDesignView';
import { FullLineupView } from './components/FullLineupView';
import { Footer } from './components/Footer';
import { SpotlightModal } from './components/SpotlightModal';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('grand-design');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [quickQuery, setQuickQuery] = useState('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [highlightedNim, setHighlightedNim] = useState<string | null>(null);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>(
    () => createInitialAccordionState()
  );

  const memberRefs = useRef<Record<string, HTMLElement | null>>({});
  const highlightTimeoutRef = useRef<number | null>(null);

  const registerMemberRef = useCallback((nim: string, el: HTMLElement | null) => {
    memberRefs.current[nim] = el;
  }, []);

  const handleSelectView = useCallback((view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleProceedToLineup = useCallback((targetSectionId?: string) => {
    setActiveView('full-lineup');
    setActiveCategory('all');

    if (!targetSectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetSectionId === 'section-executive') {
      setExpandedUnitIds((prev) => ({ ...prev, 'pimpinan-umum': true }));
    } else if (targetSectionId === 'section-sekben') {
      setExpandedUnitIds((prev) => ({ ...prev, sekben: true }));
    }

    window.setTimeout(() => {
      const target = document.getElementById(targetSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 280);
  }, []);

  const triggerSpotlight = useCallback((member: Member) => {
    setActiveView('full-lineup');
    setActiveCategory('all');
    setQuickQuery('');
    setExpandedUnitIds((prev) => expandUnitForMember(prev, member));
    setHighlightedNim(member.nim);

    if (highlightTimeoutRef.current !== null) {
      window.clearTimeout(highlightTimeoutRef.current);
    }
    highlightTimeoutRef.current = window.setTimeout(() => {
      setHighlightedNim(null);
    }, 4800);

    // Allow AnimatePresence view transition & accordion height expansion before scrolling
    window.setTimeout(() => {
      const el =
        memberRefs.current[member.nim] ??
        document.getElementById(`member-${member.nim}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 320);
  }, []);

  const handleToggleUnit = useCallback((unitId: string) => {
    setExpandedUnitIds((prev) => toggleAccordionUnit(prev, unitId));
  }, []);

  const handleExpandUnit = useCallback((unitId: string) => {
    setExpandedUnitIds((prev) => ({
      ...prev,
      [unitId]: true,
    }));
  }, []);

  // Keyboard shortcut '/' or Cmd/Ctrl+K opens Command Palette Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchModalOpen(true);
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#041022] text-[#F8F9FA]">
      {/* Subtle 3% Editorial Grain Overlay */}
      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none fixed inset-0 z-50"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeView={activeView}
          onSelectView={handleSelectView}
          onOpenSearch={() => setIsSearchModalOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeView === 'grand-design' ? (
              <motion.div
                key="view-grand-design"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <GrandDesignView
                  onProceedToLineup={handleProceedToLineup}
                  onOpenSearch={() => setIsSearchModalOpen(true)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="view-full-lineup"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <FullLineupView
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                  quickQuery={quickQuery}
                  onChangeQuickQuery={setQuickQuery}
                  highlightedNim={highlightedNim}
                  expandedUnitIds={expandedUnitIds}
                  onToggleUnit={handleToggleUnit}
                  onExpandUnit={handleExpandUnit}
                  onOpenCommandSearch={() => setIsSearchModalOpen(true)}
                  registerMemberRef={registerMemberRef}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onSelectView={handleSelectView}
          onJumpToRosterSection={handleProceedToLineup}
          onOpenSearch={() => setIsSearchModalOpen(true)}
        />
      </div>

      <SpotlightModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectMember={triggerSpotlight}
      />
    </div>
  );
}
