import React from 'react';

interface SocialLinksProps {
  className?: string;
}

const SOCIAL_CHANNELS = [
  {
    name: 'Instagram HIMAKA IT-PLN',
    href: 'https://www.instagram.com/himaka_itpln/',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'TikTok HIMAKA IT-PLN',
    href: 'https://www.tiktok.com/@himaka_itpln?is_from_webapp=1&sender_device=pc',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 12a4.5 4.5 0 1 0 4.5 4.5V3.5c1.1 2.2 3.1 3.7 5.5 4v3.2a8.2 8.2 0 0 1-5.5-2.1" />
      </svg>
    ),
  },
  {
    name: 'YouTube HIMAKA IT-PLN',
    href: 'https://www.youtube.com/@HIMAKASTTPLN',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.25" y="4.75" width="19.5" height="14.5" rx="4.25" />
        <polygon
          points="10,9.25 16,12 10,14.75"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
];

export const SocialLinks: React.FC<SocialLinksProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {SOCIAL_CHANNELS.map((channel) => (
        <a
          key={channel.name}
          href={channel.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={channel.name}
          title={channel.name}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F8F9FA]/75 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#CCA562] focus-visible:text-[#CCA562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA562]"
        >
          {channel.icon}
        </a>
      ))}
    </div>
  );
};
