import React from 'react';

const MARQUEE_ITEMS = [
  'Kabinet Artha Navya',
  'HIMAKA IT-PLN',
  '56 Verified Stewards',
  'Executive Board',
  'Sekretaris & Bendahara',
  'Departments',
  'Bureaus',
  'Mandate 2026/2027',
];

export const MarqueeRibbon: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="editorial-marquee overflow-hidden border-b border-[#CFA349]/15 bg-[#041022] py-3.5"
    >
      <div className="editorial-marquee-track">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div
                key={`${loopIdx}-${idx}`}
                className="flex shrink-0 items-center gap-6 px-6 font-mono text-[11px] tracking-[0.24em] text-[#94A3B8] uppercase"
              >
                <span className={idx % 2 === 0 ? 'text-[#CFA349]' : 'text-[#F8F9FA]/80'}>
                  {item}
                </span>
                <span className="h-1 w-1 rotate-45 bg-[#CFA349]/50" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
