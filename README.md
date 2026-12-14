# Purnatv — design-direction prototypes

Five animated, responsive prototypes for the Purnatv villa website (Sukham Wellness Village, Dehradun), plus a preview hub, device previews and a live components page.

Next.js 15 (App Router) · TypeScript · Tailwind v4 (tokens as CSS variables) · GSAP 3 + ScrollTrigger + SplitText · Lenis · Framer Motion · React Three Fiber (the Walkthrough shader) · React Hook Form + Zod.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Routes

| Route | Page |
|---|---|
| `/` | Preview hub: one card per design, with Desktop / Tablet / Mobile previews and a link to its Figma frame |
| `/forma` `/walkthrough` `/nocturne` `/resort` `/monolith` | The five designs |
| `/components` | Every kit with live states (hover, open, active, depth; switches force a state) |
| `/preview/[slug]?device=desktop\|tablet\|mobile` | The design in an iframe inside a device bezel (1440×900, 834×1112, 390×844), with a device switch and "Replay animations" |

Breakpoints: mobile ≤ 599, `tablet:` 600–1023, `desktop:` ≥ 1024. Content caps at 1440 px; full-bleed media keeps bleeding.

## How closely each design matches Figma

The Figma MCP server stopped answering partway through (Starter-plan call limit). What was read before that:

| Design | Read from Figma | Built from structure + spec only |
|---|---|---|
| 1 · Forma | Every desktop section, the tablet and mobile heroes, all images, roofline masks | Tablet/mobile layout of the lower sections |
| 3 · Nocturne | Every desktop section and image | Tablet/mobile frames |
| 4 · Resort | Hero (header, card, badge, booking bar), the three gifts, the clay icons | Gallery fan, residences, closing card, footer (layer names and sizes only), tablet/mobile |
| 5 · Monolith | Layer names, sizes, all text and the three island renders (cut out to transparent layers) | Visual styling |
| 2 · Walkthrough | Scene list, Scene 6 copy and hotspot positions | The other seven scenes' copy and all scene renders |

When the Figma limit resets (or with a higher plan), re-check these against their frames: Resort `12:169`, `12:184`, `12:214`; Monolith `13:127`; every tablet/mobile frame except the Walkthrough.

## Swapping in the real renders

Every image goes through **`src/lib/images.ts`**. Each entry has its Figma node and a `status`:

- `figma`: exported from the Figma file (still an AI artist's impression).
- `stand-in`: not exported yet; another photo is shown in its place. None are left: every image is now a Figma export. To add one, export the `figmaNode` at 2x, put it in `public/img/` and set `src`.

The islands are the Figma renders with their flat backgrounds removed (`public/img/monolith/island-*.webp`, transparent WebP), so each one floats over its section as an image layer, not a 3D model. `src/designs/monolith/Island.tsx` adds the depth: a soft contact shadow that breathes with the bob, a drop shadow that follows the outline, and a slight tilt toward the mouse on desktop.

The Monolith also scrolls through clouds (`src/designs/monolith/Clouds.tsx`, images in `public/img/monolith/clouds/`, rendered once in Chrome with an SVG fractal-noise filter). In the hero, near clouds part from the centre on load and rush outward past the camera as you scroll, while a far bank behind the island lags behind. A cloud bank sits on the seam between the sky hero and the navy "Two views" section, so scrolling drops you through it. More clouds rise into the closing "Book a visit" section. Text always sits above the clouds. With reduced motion turned on, the clouds stay still.

Keep the "Artist's impression" captions until the renders are final.

## Copy

- Shared copy: `src/lib/content.ts`. Every `[bracketed]` placeholder is kept as written.
- Walkthrough chapters: `src/designs/walkthrough/walkthrough.config.ts`. Chapters 2–5 and 7 show `[Chapter title — copy in Figma 16:xxx]` placeholders. Paste the text from each scene frame. Scene 6's two unnamed hotspots are also placeholders.
- Resort gallery prints (`prints` in `ResortPage.tsx`) were chosen from the exported photos. Confirm them against `12:169`.

## Motion constants

All durations, eases, offsets and per-design values live in **`src/lib/motion.config.ts`**. Shared helpers in `src/components/motion/`:

- `SmoothScroll`: Lenis (lerp 0.1, wheelMultiplier 1) driven by the GSAP ticker and synced to ScrollTrigger. Turned off for reduced motion.
- `<Reveal>`: fade up 32 px at `top 80%`, once; `stagger` animates its children.
- `<SplitLines>`: line mask reveal (yPercent 110 → 0, 80 ms stagger); `variant="blur"` gives the R4 blur-in.
- `<ClipImage>`: `inset(12% round r)` → `inset(0)` with the image scaling 1.15 → 1, plus optional parallax.
- `CountUp` / `useCountUp`: counts once in view.
- `useTilt`: pointer-follow 3D tilt.

Reduced motion: Lenis, parallax, pinning, scrub and 3D moves are off; content shows at its Figma rest state; the Walkthrough becomes a stack of stills with static hotspot labels.

## How the Walkthrough moves

The scroll effect follows the Dribbble reference ("Altura" by Shahriar Sohag): scroll drives one continuous camera that never stops, and it changes rooms with camera moves rather than cuts.

`src/designs/walkthrough/WalkStage.tsx` is one full-screen WebGL shader over the eight Figma renders (`public/img/walk/`). Each render has a depth map (`public/img/walk/depth/`, made with Depth Anything V2 Small), so the camera moves in 2.5D: near things (steps, sofas, trees) grow and slide more than the far ridges.

- While a chapter rests, the camera keeps drifting forward with a slight sideways truck (and follows the mouse on desktop). The copy drifts with it.
- Each chapter's `out` in `walkthrough.config.ts` picks the move to the next scene:
  - `walk`: focus and zoom: the camera zooms hard into the `focus` point (edges streak, the focus stays sharp), and the next scene arrives zoomed in and settles.
  - `whip`: a quick sideways snap with motion blur.
  - `pull`: draw back to the wide view.
  - `tilt`: swing down onto the next view.
  - `dusk`: the light drains to blue, then the villa lights up at night.
- Renders and copy come from the Figma frames `16:147`–`16:526` (desktop), `44:726` (tablet) and `44:965` (mobile). Hotspot `x`/`y` are % of the image.
- No WebGL, or reduced motion: the page shows the stacked stills.
- To regenerate a depth map after changing a render, run Depth Anything V2 on it and save a 768×432 grey PNG (white = near) as `public/img/walk/depth/<name>-depth.png`.

## Forms

The visit form is front-end only (React Hook Form + Zod). It validates inline, shows a 400 ms loading state, then the success panel. Wire `onSubmit` in `src/components/ui/VisitForm.tsx` to the CRM, and fill in the WhatsApp number.
