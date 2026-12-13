import React from 'react';
import { Member } from '../data/lineup';
import { formatIndex } from '../utils/searchAndFilter';

interface MemberRowProps {
  member: Member;
  isHighlighted?: boolean;
  size?: 'monumental' | 'standard';
  registerRef?: (nim: string, el: HTMLElement | null) => void;
}

export const MemberRow: React.FC<MemberRowProps> = ({
  member,
  isHighlighted = false,
  size = 'standard',
  registerRef,
}) => {
  const isMonumental = size === 'monumental';
  const secondaryLabel = member.divisionName ?? member.roleTitle;

  return (
    <article
      id={`member-${member.nim}`}
      ref={(el) => registerRef?.(member.nim, el)}
      data-member-nim={member.nim}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      tabIndex={0}
      className={`group relative grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-b border-[#CFA349]/14 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#CFA349] sm:grid-cols-12 sm:items-center sm:gap-x-4 sm:gap-y-2 ${
        isMonumental ? 'py-4 sm:py-8' : 'py-3.5 sm:py-4.5'
      } ${
        isHighlighted
          ? 'spotlight-row-active px-2.5 sm:px-5'
          : 'px-1 hover:border-[#CFA349]/60 hover:bg-[#09365D]/22 sm:px-3'
      }`}
    >
      {/* Desktop Index Number */}
      <div className="hidden sm:col-span-1 sm:block">
        <span className="font-mono text-xs tracking-[0.18em] text-[#94A3B8] tabular-nums transition-colors duration-200 group-hover:text-[#CFA349]">
          {formatIndex(member.index)}
        </span>
      </div>

      {/* Member Name & Subtitle (splits onto top-left & bottom-left lines on mobile) */}
      <div className="contents sm:col-span-6 sm:block sm:transition-transform sm:duration-200 sm:group-hover:translate-x-1.5">
        <h3
          className={`col-start-1 row-start-1 truncate text-[#F8F9FA] transition-colors duration-200 group-hover:text-[#F4E6C3] sm:whitespace-normal ${
            isMonumental
              ? 'font-sans text-sm font-semibold sm:font-display sm:text-3xl sm:tracking-[0.04em] sm:uppercase lg:text-4xl'
              : 'font-sans text-sm font-semibold tracking-[0.01em] sm:text-base sm:font-medium lg:text-lg'
          }`}
        >
          {member.name}
        </h3>
        <p className="col-start-1 row-start-2 truncate text-[11px] tracking-wide text-[#94A3B8] sm:mt-0.5 sm:text-xs sm:whitespace-normal">
          <span className="sm:hidden">{secondaryLabel}</span>
          <span className="hidden sm:inline">
            {member.roleTitle}
            {member.divisionName ? ` · ${member.divisionName}` : ''}
          </span>
        </p>
      </div>

      {/* Role Badge (Top-Right in Gold on Mobile, Col 8-10 on Desktop) */}
      <div className="col-start-2 row-start-1 justify-self-end sm:col-span-3 sm:col-start-auto sm:row-auto sm:text-right">
        <span
          className={`inline-block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase transition-all duration-200 sm:text-[11px] sm:font-medium sm:tracking-[0.18em] ${
            isHighlighted
              ? 'text-[#CFA349]'
              : 'text-[#CFA349] sm:text-[#94A3B8] sm:group-hover:text-[#CFA349]'
          }`}
        >
          {member.roleBadge}
        </span>
      </div>

      {/* Tabular NIM (Bottom-Right on Mobile, Col 11-12 on Desktop) */}
      <div className="col-start-2 row-start-2 justify-self-end text-right sm:col-span-2 sm:col-start-auto sm:row-auto">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#F8F9FA]/90 tabular-nums transition-colors duration-200 group-hover:text-[#CFA349] sm:text-sm sm:tracking-[0.14em]">
          {member.nim}
        </span>
      </div>
    </article>
  );
};
