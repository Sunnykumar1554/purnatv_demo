type P = { className?: string; color?: string; size?: number };

/** Diagonal arrow (Figma "Arrow", 16 px) */
export function ArrowUpRight({ className = "", color = "currentColor", size = 16 }: P) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M4.667 11.333 11.333 4.667M11.333 10V4.667H6" stroke={color} strokeWidth="1.467" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Right arrow (Figma core Button arrow, 18 px) */
export function ArrowRight({ className = "", color = "currentColor", size = 18 }: P) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 18 18" fill="none" className={className}>
      <path d="M3.75 9h10.5M9.75 13.5 14.25 9 9.75 4.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ className = "", color = "currentColor", size = 20 }: P) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path d="M3.333 5.833h13.334M3.333 10h13.334M3.333 14.167h13.334" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className = "", color = "currentColor", size = 20 }: P) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path d="M5 5l10 10M15 5 5 15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className = "", color = "currentColor", size = 28 }: P) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 28 28" fill="none" className={className}>
      <circle cx="14" cy="14" r="13" stroke={color} strokeWidth="1.5" />
      <path d="m8.5 14.5 3.5 3.5 7.5-8" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Glyphs for the shared 3D icons (Components — 3D, 22:74). Drawn on a 32 px grid. */
export const glyphs = {
  mountain: "M3 26 12.5 9l5 8 3-4.5L29 26Z",
  river: "M6 4c6 4-4 8 2 12s10 2 6 8-6 4-4 6M18 4c4 3-2 6 2 9",
  lotus: "M16 25c-5 0-10-3-12-8 4 0 8 2 12 8Zm0 0c5 0 10-3 12-8-4 0-8 2-12 8Zm0 0c-3-3-4-8 0-15 4 7 3 12 0 15Z",
  home: "M5 15 16 6l11 9M8 13v13h16V13M13 26v-7h6v7",
  sun: "M16 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12ZM16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1",
  pin: "M16 29s-9-8.4-9-15a9 9 0 1 1 18 0c0 6.6-9 15-9 15Zm0-11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
} as const;
export type GlyphName = keyof typeof glyphs;
