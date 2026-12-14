/** Shared copy (Part E). Keep every [bracketed] placeholder exactly as written. */
export const site = {
  name: "Purnatv",
  eyebrow: "Sukham Wellness Village · Dehradun",
  headline: "Where the mountains meet the river.",
  sub: "Private luxury villas on the Shivalik slopes of Dehradun, with lifetime premium membership of Sukham Health Care & Wellness Center.",
  ctaPrimary: "Book a private visit",
  ctaSecondary: "Download brochure",
  phone: "+91 [XXXXX XXXXX]",
  rera: "RERA No. [ ]",
  address:
    "Sukham Wellness Village, Santala Devi Road, near Kamakhya Mandir, Galajwari, Dehradun, Uttarakhand 248003",
  artist: "Images are artist's impressions.",
};

export const highlights = [
  { value: "Mountain + river", label: "Two views from one home" },
  { value: "Lifetime", label: "Sukham premium wellness membership" },
  { value: "~15 km", label: "From Dehradun city" },
  { value: "[N]", label: "Private villas only" },
];

export const villas = [
  { name: "The Ridge Villa", view: "Mountain view", bhk: "[3]", status: "Available", image: "ridgeVilla" as const },
  { name: "The River Villa", view: "River view", bhk: "[4]", status: "Few left", image: "riverVilla" as const },
  { name: "[Third villa type]", view: "Mountain & river view", bhk: "[X]", status: "Available", image: "blueHourVilla" as const },
];
export const villaSpec = (bhk: string) => `${bhk} BHK · [X,XXX] sq ft · from ₹[Price]`;
export const villaSpecLong = (bhk: string) => `${bhk} BHK · [X,XXX] sq ft · [XXX] sq yd plot · from ₹[Price]`;

export const places = [
  { name: "Santala Devi Temple", note: "Hilltop shrine with wide views over the Doon valley", distance: "[X] min" },
  { name: "Nun river", note: "One of Dehradun’s few rivers with water all year", distance: "Below the estate" },
  { name: "Kamakhya Mandir", note: "The neighbouring temple named in our address", distance: "[X] min" },
  { name: "Dehradun city", note: "Schools, hospitals and the railway station", distance: "~15 km" },
  { name: "Jolly Grant Airport", note: "Flights to Delhi and beyond", distance: "~37 km" },
];

export const nav = ["The Estate", "Villas", "Wellness", "Location", "Contact"];

export type DesignSlug = "forma" | "walkthrough" | "nocturne" | "resort" | "monolith";

export const designs: {
  slug: DesignSlug;
  n: number;
  name: string;
  idea: string;
  refs: string;
  poster: string;
  figma: { desktop: string; tablet: string; mobile: string };
  verified: string;
}[] = [
  {
    slug: "forma", n: 1, name: "Forma",
    idea: "A giant wordmark behind the villa roof, on a calm, sky-lit page.",
    refs: "R6 Bverselabs · R2 Aureo · R5 FERRO · R3 Grove",
    poster: "/img/forma-hero.png",
    figma: { desktop: "18-152", tablet: "43-670", mobile: "43-824" },
    verified: "Desktop fully matched; tablet and mobile heroes matched",
  },
  {
    slug: "walkthrough", n: 2, name: "Walkthrough",
    idea: "Scroll walks you into each render: through the door, every room, out to the deck and into the night.",
    refs: "R1 Soraia · R5 FERRO · R4 Northbeam",
    poster: "/img/walk/6-villa.jpg",
    figma: { desktop: "16-146", tablet: "44-726", mobile: "44-965" },
    verified: "Layout, copy, hotspots and scene renders from the Figma frames 16:147–16:526, 44:726 and 44:965",
  },
  {
    slug: "nocturne", n: 3, name: "Nocturne",
    idea: "Cinematic night CGI: a draggable 3D ring of villas and glass that floats in depth.",
    refs: "R1 Soraia · R3 Grove · R4 Northbeam",
    poster: "/img/n-hero-night.png",
    figma: { desktop: "11-97", tablet: "45-852", mobile: "45-940" },
    verified: "Desktop fully matched",
  },
  {
    slug: "resort", n: 4, name: "Resort",
    idea: "Warm, rounded and sunny, with a booking bar on the hero and a fan of prints.",
    refs: "R4 Northbeam · R2 Aureo · R3 Grove",
    poster: "/img/r-hero.png",
    figma: { desktop: "12-113", tablet: "46-933", mobile: "46-1040" },
    verified: "Hero and gifts matched; later sections from Figma structure",
  },
  {
    slug: "monolith", n: 5, name: "Monolith",
    idea: "Floating island renders, layered like 3D, under an outlined wordmark that draws itself.",
    refs: "R5 FERRO · R6 Bverselabs · R1 Soraia",
    poster: "/img/f-mountain-side.png",
    figma: { desktop: "13-127", tablet: "47-1007", mobile: "47-1100" },
    verified: "Copy, layout and the three island renders from Figma (8:89–8:91), cut out as image layers",
  },
];

export const figmaUrl = (node: string) => `https://www.figma.com/design/e8M5xlqWGgEr8LngqL2UDb?node-id=${node}`;
