/**
 * Every motion constant in one place (Part C, global motion rules).
 * Tune durations, eases and offsets here; components read from this file.
 */
export const ease = {
  /** entrances — cubic-bezier(.2,.7,.2,1) */
  out: "power3.out",
  outCss: "cubic-bezier(.2,.7,.2,1)",
  in: "power2.in",
  inOut: "sine.inOut",
  count: "power2.out",
} as const;

export const spring = {
  default: { type: "spring" as const, stiffness: 260, damping: 26 },
  snap: { type: "spring" as const, stiffness: 120, damping: 20 },
  bouncy: { type: "spring" as const, stiffness: 320, damping: 14 },
};

export const duration = {
  hoverFast: 0.15,
  hover: 0.3,
  reveal: 0.8,
  revealLong: 0.9,
  heroIntro: 1.4,
  count: 1.2,
  hairline: 0.8,
  exit: 0.3,
} as const;

export const stagger = {
  lines: 0.08,
  words: 0.04,
  cards: 0.09,
  links: 0.06,
  default: 0.07,
} as const;

export const reveal = {
  /** default reveal: fade up 32 px at "top 80%", once */
  y: 32,
  start: "top 80%",
  once: true,
  /** headline line reveal */
  lineYPercent: 110,
  /** image clip reveal */
  clipFrom: "inset(12% 12% 12% 12% round 24px)",
  clipTo: "inset(0% 0% 0% 0% round 24px)",
  imageScaleFrom: 1.15,
} as const;

export const lenisOptions = { lerp: 0.1, wheelMultiplier: 1 } as const;

/** Per-design constants */
export const forma = {
  heroIntro: { photoScaleFrom: 1.08, wordmarkYPercent: 35, wordmarkDelay: 0.2, wordmarkDur: 0.9, chromeDelay: 0.7 },
  heroScroll: { pinVh: 60, photoTo: 1.06, wordmarkY: -12, villaY: -4 },
  cardTilt: { maxX: 6, maxY: 8, perspective: 1100 },
  statementFill: { start: "top 75%", end: "bottom 45%", mutedOpacity: 0.35 },
} as const;

export const walkthrough = {
  chapters: 8,
  vhPerChapter: 130,
  outgoingScale: 1.14,
  incomingScaleFrom: 1.08,
  fadeWindow: 0.35,
  blurPx: 6,
  driftScale: 0.02,
  titleBlur: 12,
} as const;

export const nocturne = {
  heroIntro: { brightnessFrom: 0.4, scaleFrom: 1.1, dur: 1.6 },
  ring: { perspective: 1200, stepDeg: 26, farDeg: 48, sideZ: -90, farZ: -250, pinVh: 150, vhPerCard: 30 },
  glassZ: [120, 200, 140],
  glassScrollY: [-40, -80, -120],
} as const;

export const resort = {
  heroClipFrom: "inset(8% 8% 8% 8% round 32px)",
  heroClipTo: "inset(0% 0% 0% 0% round 32px)",
  fan: {
    stacked: { rotateY: -20, rotateZ: 0, z: 0 },
    poses: [
      { rotateY: -28, rotateZ: -9, z: 0, x: -180 },
      { rotateY: -22, rotateZ: -3, z: 40, x: -60 },
      { rotateY: -17, rotateZ: 3, z: 80, x: 60 },
      { rotateY: -12, rotateZ: 9, z: 120, x: 180 },
    ],
    scrubVh: 60,
  },
} as const;

export const monolith = {
  strokeDur: 1.6,
  letterStagger: 0.08,
  bob: { y: 10, rotate: 1.5, dur: 6 },
  parallax: { word: -20, island: -8, chips: -30 },
} as const;
