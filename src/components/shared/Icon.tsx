import type { ReactNode } from 'react';

const paths = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </>
  ),
  up: (
    <>
      <path d="M12 19V5M6 11l6-6 6 6"/>
    </>
  ),
  external: (
    <>
      <path d="M7 17L17 7M9 7h8v8"/>
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/>
    </>
  ),
  moon: (
    <>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>
    </>
  ),
  menu: (
    <>
      <path d="M4 8h16M4 16h16"/>
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18"/>
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4.5 1.4-4.5-2.3-6-2.8M15 21.5v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6 0C6.5 2.7 5.4 3 5.4 3a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 9.6c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3v3.4"/>
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <path d="M8 10.5v6M8 7.3v.1M12 16.5v-6M12 13a2.3 2.3 0 0 1 4.5 0v3.5"/>
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5"/>
      <path d="M4 7.5l8 6 8-6"/>
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9"/>
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>
    </>
  ),
  loop: (
    <>
      <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>
    </>
  ),
  brain: (
    <>
      <circle cx="6" cy="6" r="2"/>
      <circle cx="6" cy="18" r="2"/>
      <circle cx="18" cy="12" r="2"/>
      <circle cx="12" cy="12" r="2"/>
      <path d="M7.5 7.5l3 3M7.5 16.5l3-3M14 12h2"/>
    </>
  ),
  code: (
    <>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>
    </>
  ),
  check: (
    <>
      <path d="M5 12.5l4.5 4.5L19 7.5"/>
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7.5v5.5M12 16.3v.1"/>
    </>
  ),
  n8n: (
    <>
      <circle cx="4.5" cy="12" r="2"/>
      <circle cx="11" cy="12" r="2"/>
      <circle cx="19" cy="7" r="2"/>
      <circle cx="19" cy="17" r="2"/>
      <path d="M6.5 12H9M13 12c3 0 1.5-5 4-5M13 12c3 0 1.5 5 4 5"/>
    </>
  ),
  voice: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3"/>
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4"/>
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="4" width="7" height="6" rx="1.5"/>
      <rect x="14" y="14" width="7" height="6" rx="1.5"/>
      <path d="M10 7h4a3 3 0 0 1 3 3v4"/>
    </>
  ),
  braces: (
    <>
      <path d="M8 4C5.5 4 6.5 8 6 10c-.3 1.3-1 2-2 2 1 0 1.7.7 2 2 .5 2-.5 6 2 6M16 4c2.5 0 1.5 4 2 6 .3 1.3 1 2 2 2-1 0-1.7.7-2 2-.5 2 .5 6-2 6"/>
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/>
      <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"/>
    </>
  ),
  chart: <path d="M4 4v16h16M8 15l3.5-4.5 3 2.5L20 7" />,
  spark: <path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8L12 4z" />,
  server: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="2" />
      <rect x="4" y="13" width="16" height="7" rx="2" />
      <path d="M8 7.5h.1M8 16.5h.1M12 7.5h4M12 16.5h4" />
    </>
  ),
  chain: (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
  graph: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5.5" cy="18" r="2.2" />
      <circle cx="18.5" cy="18" r="2.2" />
      <path d="M11 7l-4.5 9M13 7l4.5 9M7.7 18h8.6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** Line icons on a 24px grid. Decorative by default: label the control, not the icon. */
export const Icon = ({ name, size = 20, className = '' }: IconProps) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`flex-none ${className}`}
  >
    {paths[name]}
  </svg>
);
