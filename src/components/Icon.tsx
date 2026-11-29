import type { CSSProperties } from 'react';
export type IconName =
  | 'book'
  | 'grid'
  | 'clock'
  | 'bookmark'
  | 'chart'
  | 'search'
  | 'check'
  | 'close'
  | 'sun'
  | 'moon'
  | 'chevron'
  | 'flag'
  | 'download'
  | 'upload'
  | 'github'
  | 'settings'
  | 'spark'
  | 'menu'
  | 'play'
  | 'layers';
const paths: Record<IconName, React.ReactNode> = {
  book: (
    <>
      <path d="M3 4h6a4 4 0 0 1 3 1 4 4 0 0 1 3-1h6v15h-6a4 4 0 0 0-3 1 4 4 0 0 0-3-1H3z" />
      <path d="M12 5v15M6 8h3m-3 4h3m6-4h3m-3 4h3" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
  chart: <path d="M4 3v17h17M8 15v-4m5 4V7m5 8V4" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  flag: <path d="M5 21V3m0 1c4-4 10 4 14 0v10c-4 4-10-4-14 0" />,
  download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />,
  upload: <path d="M12 16V4m-4 4 4-4 4 4M4 16v5h16v-5" />,
  github: (
    <path d="M8 21v-4c-4 1-4-2-5-2m13 6v-4c0-1-.3-1.5-1-2 3-.3 5-1.5 5-5 0-1-.4-2-1-3 .2-1 .2-2-0.3-3-1 0-2 .5-3 1a12 12 0 0 0-7.4 0C7.3 4.5 6.3 4 5.3 4c-.5 1-.5 2-.3 3-.6 1-1 2-1 3 0 3.5 2 4.7 5 5-.7.5-1 1-1 2" />
  ),
  settings: (
    <>
      <path d="M4 7h16M4 17h16" />
      <circle cx="9" cy="7" r="3" />
      <circle cx="15" cy="17" r="3" />
    </>
  ),
  spark: <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  play: <path d="m8 4 12 8-12 8z" />,
  layers: <path d="m12 3 10 5-10 5L2 8zM3 13l9 5 9-5M3 18l9 5 9-5" />,
};
export default function Icon({
  name,
  size = 20,
  style,
}: {
  name: IconName;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {paths[name]}
    </svg>
  );
}
