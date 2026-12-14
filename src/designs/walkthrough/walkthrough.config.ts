import type { ImageKey } from "@/lib/images";

/**
 * Walkthrough chapters: Figma section 16:146, scenes 16:147 … 16:526 (1440 × 900),
 * tablet 44:726, mobile 44:965. Copy, hotspot labels and positions are taken from the frames.
 *
 * Positions are % of the scene IMAGE (1536 × 864) from the top-left, so they stay on their
 * spot at any screen size. Scene 6 is shown "contained" in a box on navy; its positions are %
 * of that box. `focus` is the point scroll walks into on the way to the next scene.
 */
export type Hotspot = { x: number; y: number; title: string; note: string; side?: "left" | "right" };
export type Chapter = {
  id: string;
  label: string; // chapter-bar label
  figma: string;
  image: ImageKey;
  eyebrow: string;
  title: string;
  body: string;
  ctas?: { label: string; kind: "visit" | "plans" | "skip" | "call"; style: "solid" | "outline" }[];
  hotspots?: Hotspot[];
  focus: [number, number];
  /** object-position used when a narrow screen crops the render */
  anchor?: [number, number];
  /** "cover" = full-bleed render; "box" = the cutaway model on navy (scene 6) */
  frame?: "cover" | "box";
  /** where the copy block sits on desktop */
  layout: "hero" | "bottom" | "side" | "finale";
  /** How the camera leaves this scene for the next (after the Dribbble reference):
   *  walk = focus on the focus point and zoom into it, the next scene settling out of the zoom; whip = fast sideways pan with motion blur;
   *  pull = draw back to reveal the next view; tilt = swing down onto the next view; dusk = day into night. */
  out?: "walk" | "whip" | "pull" | "tilt" | "dusk";
};

export const chapters: Chapter[] = [
  {
    id: "arrival", label: "Arrival", figma: "16-147", image: "walk1", layout: "hero", out: "walk",
    eyebrow: "Sukham Wellness Village · Dehradun",
    title: "Where the mountains meet the river.",
    body: "Scroll to walk through a Purnatv villa, from the garden path to the deck.",
    ctas: [{ label: "Book a private visit", kind: "visit", style: "solid" }, { label: "Skip the tour", kind: "skip", style: "outline" }],
    hotspots: [
      { x: 74.9, y: 52, title: "Nun river", note: "Flows all year through the valley" },
      { x: 48.7, y: 71.1, title: "Purnatv villas", note: "On the Shivalik slopes, near Santala Devi" },
    ],
    focus: [0.47, 0.66], anchor: [0.3, 0.5],
  },
  {
    id: "approach", label: "Approach", figma: "16-203", image: "walk2", layout: "bottom", out: "walk",
    eyebrow: "02 · The approach",
    title: "A path that rises to the ridge.",
    body: "Stone steps climb through the garden to a villa that sits lightly on the hillside.",
    hotspots: [
      { x: 32.5, y: 25.6, title: "Teak-clad upper floor", note: "Warm vertical slats" },
      { x: 60.6, y: 16.7, title: "Cantilevered roof", note: "Shade for the balcony" },
      { x: 47.2, y: 50, title: "Himalayan stone base", note: "Rough-cut, local stone" },
    ],
    focus: [0.47, 0.52], anchor: [0.47, 0.5],
  },
  {
    id: "entrance", label: "Entrance", figma: "16-256", image: "walk3", layout: "bottom", out: "walk",
    eyebrow: "03 · The entrance",
    title: "The door opens onto the hills.",
    body: "A tall teak pivot door, stone walls and still water: the view starts at the threshold.",
    hotspots: [
      { x: 22.5, y: 25.4, title: "Stone walls", note: "Himalayan stone, inside and out" },
      { x: 48.1, y: 39.8, title: "Teak pivot door", note: "[Height to confirm]" },
      { x: 71.2, y: 76.7, title: "Stepping stones", note: "Across a reflecting pool" },
    ],
    focus: [0.62, 0.47], anchor: [0.55, 0.5],
  },
  {
    id: "living", label: "Living", figma: "16-309", image: "walk4", layout: "bottom", out: "whip",
    eyebrow: "04 · The living room",
    title: "Double-height glass, framed ridges.",
    body: "The Shivalik ridges fill the room, blue at dawn and gold at dusk.",
    hotspots: [
      { x: 53.7, y: 14.2, title: "Teak slat ceiling", note: "[X] ft high" },
      { x: 45.6, y: 36.7, title: "Full-height glass", note: "Facing the ridges" },
      { x: 12.5, y: 44.4, title: "Stone fireplace wall", note: "For winter evenings" },
    ],
    focus: [0.8, 0.36], anchor: [0.5, 0.5],
  },
  {
    id: "master", label: "Master suite", figma: "16-362", image: "walk5", layout: "bottom", out: "pull",
    eyebrow: "05 · The master suite",
    title: "Wake up to the river.",
    body: "The bed faces the valley, with the Nun river winding below.",
    hotspots: [
      { x: 23.1, y: 21.1, title: "Teak-panelled walls", note: "Quiet and warm" },
      { x: 76.9, y: 16.7, title: "Private balcony", note: "Under the roof slab" },
      { x: 60.6, y: 35.6, title: "River-facing glass", note: "Opens to the balcony" },
    ],
    focus: [0.6, 0.46], anchor: [0.6, 0.5],
  },
  {
    id: "villa", label: "Whole villa", figma: "16-415", image: "walk6", layout: "side", frame: "box", out: "tilt",
    eyebrow: "06 · The whole villa",
    title: "See every room at once.",
    body: "Both floors at a glance: [3] BHK, [X,XXX] sq ft on a [XXX] sq yd plot.",
    ctas: [{ label: "Download floor plans", kind: "plans", style: "solid" }],
    hotspots: [
      { x: 40.5, y: 25.6, title: "Upper floor", note: "Bedrooms with valley views" },
      { x: 28, y: 59.3, title: "Ground floor", note: "Living, dining and kitchen" },
      { x: 78.3, y: 49, title: "Pool and deck", note: "On the valley side", side: "left" },
    ],
    focus: [0.78, 0.49],
  },
  {
    id: "deck", label: "Deck", figma: "16-473", image: "walk7", layout: "bottom", out: "dusk",
    eyebrow: "07 · The deck",
    title: "Evenings that turn gold.",
    body: "An infinity-edge pool on the valley side, where the day ends with the ridges glowing.",
    hotspots: [
      { x: 11.9, y: 31.1, title: "Living wing", note: "Stone and glass" },
      { x: 54.4, y: 24.2, title: "Himalayan ridges", note: "Gold at dusk" },
      { x: 59.4, y: 71.1, title: "Infinity-edge pool", note: "Facing the valley" },
    ],
    focus: [0.3, 0.42], anchor: [0.4, 0.5],
  },
  {
    id: "visit", label: "Visit", figma: "16-526", image: "walk8", layout: "finale",
    eyebrow: "08 · Visit",
    title: "Walk the land before you decide.",
    body: "Every villa comes with lifetime premium membership of Sukham Health Care & Wellness Center.",
    ctas: [{ label: "Book a private visit", kind: "visit", style: "solid" }, { label: "Call +91 [XXXXX XXXXX]", kind: "call", style: "outline" }],
    focus: [0.7, 0.5], anchor: [0.68, 0.5],
  },
];

/** Scene 6 box (the cutaway model) in screen px, shared by the shader and the hotspot layer. */
export function cutawayBox(W: number, H: number) {
  if (W >= 1024) {
    const w = Math.min(0.694 * W, H * 0.63 * (16 / 9));
    const h = (w * 9) / 16;
    return { left: 0.66 * W - w / 2, top: 0.443 * H - h / 2, w, h };
  }
  const pad = W >= 600 ? 40 : 12;
  const w = W - pad * 2;
  const h = (w * 9) / 16;
  return { left: pad, top: Math.max(96, H * (W >= 600 ? 0.16 : 0.13)), w, h };
}

export type Xform = { K: number[]; O: number[]; box: boolean };

/**
 * Screen transform for a scene: image-uv (top-left origin) = screen-uv × K + O.
 * Cover scenes crop around `anchor` on narrow screens; the box scene maps into its rectangle.
 */
export function sceneXform(c: Chapter, W: number, H: number, ia: number): Xform {
  if (c.frame === "box") {
    const b = cutawayBox(W, H);
    const bx = b.left / W, by = b.top / H, bw = b.w / W, bh = b.h / H;
    return { K: [1 / bw, 1 / bh], O: [-bx / bw, -by / bh], box: true };
  }
  const va = W / H;
  const k = va > ia ? [1, ia / va] : [va / ia, 1];
  // keep Figma's centred crop on wide screens; use the anchor as the screen narrows
  const t = Math.min(1, Math.max(0, (1.4 - va) / 0.8));
  const p = [0.5 + ((c.anchor?.[0] ?? 0.5) - 0.5) * t, 0.5 + ((c.anchor?.[1] ?? 0.5) - 0.5) * t];
  return { K: k, O: [(1 - k[0]) * p[0], (1 - k[1]) * p[1]], box: false };
}

/** Image point (0–1, top-left) → screen point (0–1, top-left). */
export function toScreen(x: Xform, ix: number, iy: number) {
  return [(ix - x.O[0]) / x.K[0], (iy - x.O[1]) / x.K[1]];
}
