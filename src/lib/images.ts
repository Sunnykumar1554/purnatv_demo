/**
 * Single image map. Every image on every page goes through here, so the real
 * renders can replace the AI stand-ins by changing one line each.
 *
 * status:
 *  - "figma"     exported from the Figma file (still an AI artist's impression)
 *  - "stand-in"  the Figma asset has NOT been exported yet (MCP call limit hit);
 *                another Figma photo is shown in its place. Export `figmaNode`
 *                at 2x and drop it in /public/img with the `want` file name.
 */
export type ImageEntry = {
  src: string;
  width: number;
  height: number;
  alt: string;
  figmaNode: string;
  status: "figma" | "stand-in";
  want?: string;
};

const img = (e: ImageEntry) => e;

export const images = {
  heroWordmark: img({
    src: "/img/forma-hero.png", width: 1536, height: 1024, figmaNode: "17:152", status: "figma",
    alt: "Artist's impression: a stone-and-glass villa on a forested ridge at dusk, mist in the valleys behind",
  }),
  mountainSide: img({
    src: "/img/f-mountain-side.png", width: 1024, height: 1280, figmaNode: "1:3", status: "figma",
    alt: "Artist's impression: a timber deck and infinity pool facing snow peaks at sunrise",
  }),
  riverSide: img({
    src: "/img/f-river-side.png", width: 1024, height: 1280, figmaNode: "1:4", status: "figma",
    alt: "Artist's impression: the Nun river running clear over stones through a forested valley",
  }),
  yogaPavilion: img({
    src: "/img/f-sukham.png", width: 1536, height: 1024, figmaNode: "1:6", status: "figma",
    alt: "Artist's impression: an open yoga pavilion with mats, curtains and a view of the Himalaya at sunrise",
  }),
  ridgeVilla: img({
    src: "/img/villa-ridge.png", width: 1024, height: 1280, figmaNode: "1:7", status: "figma",
    alt: "Artist's impression: The Ridge Villa, two storeys of stone and glass above terraced gardens",
  }),
  riverVilla: img({
    src: "/img/villa-river.png", width: 1024, height: 1280, figmaNode: "1:8", status: "figma",
    alt: "Artist's impression: The River Villa's deck, with loungers and the river winding below",
  }),
  blueHourVilla: img({
    src: "/img/villa-third.png", width: 1024, height: 1280, figmaNode: "1:9", status: "figma",
    alt: "Artist's impression: a villa lit at blue hour above a lawn, the valley and river beyond",
  }),
  livingDusk: img({
    src: "/img/living-dusk.png", width: 1024, height: 1280, figmaNode: "8:85", status: "figma",
    alt: "Artist's impression (CGI): a double-height living room at dusk with walls of glass facing the peaks",
  }),
  villaNight: img({
    src: "/img/n-hero-night.png", width: 1536, height: 864, figmaNode: "8:84", status: "figma",
    alt: "Artist's impression (CGI): the villa at night, its pool lit, the river valley glittering below",
  }),
  spa: img({
    src: "/img/n-spa.png", width: 1536, height: 1024, figmaNode: "8:86", status: "figma",
    alt: "Artist's impression (CGI): the Sukham spa pool lit by candles, with a night view through glass",
  }),
  resortPool: img({
    src: "/img/r-hero.png", width: 1536, height: 864, figmaNode: "8:87", status: "figma",
    alt: "Artist's impression: a resort villa with an infinity pool facing snow peaks and forested ridges",
  }),
  clayIcons: img({
    src: "/img/clay-icons.png", width: 1920, height: 640, figmaNode: "8:88", status: "figma",
    alt: "",
  }),

  /* ── Walkthrough scene renders (from the Figma file) ─────── */
  walk1: img({ src: "/img/walk/1-arrival.jpg", width: 1536, height: 864, figmaNode: "16:138", status: "figma",
    alt: "Artist's impression: aerial view at dawn of the villa on the Shivalik slopes, the Nun river in the valley" }),
  walk2: img({ src: "/img/walk/2-approach.jpg", width: 1536, height: 864, figmaNode: "16:139", status: "figma",
    alt: "Artist's impression: stone steps rising through the garden to the villa" }),
  walk3: img({ src: "/img/walk/3-entrance.jpg", width: 1536, height: 864, figmaNode: "16:140", status: "figma",
    alt: "Artist's impression: the teak pivot door between stone walls, stepping stones across a reflecting pool" }),
  walk4: img({ src: "/img/walk/4-living.jpg", width: 1536, height: 864, figmaNode: "16:141", status: "figma",
    alt: "Artist's impression: the double-height living room facing the ridges" }),
  walk5: img({ src: "/img/walk/5-suite.jpg", width: 1536, height: 864, figmaNode: "16:142", status: "figma",
    alt: "Artist's impression: the master suite, the bed facing the Nun river valley" }),
  walk6: img({ src: "/img/walk/6-villa.jpg", width: 1536, height: 864, figmaNode: "16:143", status: "figma",
    alt: "Artist's impression: cutaway model of the whole villa, both floors and the pool" }),
  walk7: img({ src: "/img/walk/7-deck.jpg", width: 1536, height: 864, figmaNode: "16:144", status: "figma",
    alt: "Artist's impression: the deck and infinity-edge pool at golden hour" }),
  walk8: img({ src: "/img/walk/8-night.jpg", width: 1536, height: 864, figmaNode: "16:145", status: "figma",
    alt: "Artist's impression: the villa lit at night under the stars" }),
  islandVilla: img({ src: "/img/monolith/island-villa.webp", width: 871, height: 887, figmaNode: "8:89", status: "figma",
    alt: "Artist's impression (3D): a floating island with the villa and a waterfall" }),
  islandDeck: img({ src: "/img/monolith/island-deck.webp", width: 771, height: 796, figmaNode: "8:90", status: "figma",
    alt: "Artist's impression (3D): a floating island with a deck and pool" }),
  islandYoga: img({ src: "/img/monolith/island-yoga.webp", width: 948, height: 894, figmaNode: "8:91", status: "figma",
    alt: "Artist's impression (3D): a floating island with the yoga pavilion" }),
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;
