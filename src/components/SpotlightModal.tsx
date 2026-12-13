import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { FilterCategory, Member } from '../data/lineup';
import { formatIndex, searchAndFilterMembers } from '../utils/searchAndFilter';

interface SpotlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMember: (member: Member) => void;
}

const SCOPE_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All (56)' },
  { id: 'exec_sekben', label: 'Exec & Sekben' },
  { id: 'departments', label: 'Departments' },
  { id: 'bureaus', label: 'Bureaus' },
];

export const SpotlightModal: React.FC<SpotlightModalProps> = ({
  isOpen,
  onClose,
  onSelectMember,
}) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<FilterCategory>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 25);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matches = searchAndFilterMembers(query, scope);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette Spotlight Search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#041022]/80 px-4 pt-14 backdrop-blur-lg sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#CFA349]/40 bg-[#041022]/92 shadow-[0_32px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        {/* Top Command Input */}
        <div className="flex items-center gap-3 border-b border-[#CFA349]/20 px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[#CFA349]" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search member by Name, NIM, Role, or Department
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && matches.length > 0) {
                e.preventDefault();
                onSelectMember(matches[0]);
                onClose();
              }
            }}
            placeholder="Search by Name, NIM (e.g. 202431034), Role, or Dept/Biro..."
            className="w-full bg-transparent text-sm text-[#F8F9FA] placeholder-[#94A3B8]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#09365D]/60 hover:text-[#F8F9FA]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="shrink-0 cursor-pointer rounded-full border border-[#CFA349]/35 px-3 py-1 font-mono text-[10px] tracking-widest text-[#94A3B8] uppercase transition-colors hover:border-[#CFA349] hover:text-[#F8F9FA]"
          >
            ESC
          </button>
        </div>

        {/* Scope Filter Pills & Match Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CFA349]/14 bg-[#09365D]/20 px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SCOPE_TABS.map((tab) => {
              const active = scope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? 'bg-[#CFA349] font-semibold text-[#041022]'
                      : 'text-[#94A3B8] hover:bg-[#09365D]/60 hover:text-[#F8F9FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
            {matches.length} / 56 matches
          </span>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto">
          {matches.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-display text-lg tracking-[0.06em] text-[#F8F9FA] uppercase">
                No Matching Steward
              </p>
              <p className="mt-1.5 text-xs text-[#94A3B8]">
                No member matched "{query.trim()}". Check the NIM or switch scope.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#CFA349]/10">
              {matches.map((member) => (
                <li key={member.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectMember(member);
                      onClose();
                    }}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#09365D]/45 focus-visible:bg-[#09365D]/45 focus-visible:outline-none"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] text-[#CFA349] tabular-nums">
                          {formatIndex(member.index)}
                        </span>
                        <span className="truncate text-sm font-medium text-[#F8F9FA] transition-transform duration-150 group-hover:translate-x-0.5">
                          {member.name}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#94A3B8]">
                        {member.roleBadge} · {member.unitName}
                        {member.divisionName ? ` / ${member.divisionName}` : ''}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono text-xs text-[#CFA349] tabular-nums">
                        {member.nim}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#CFA349]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
