"use client";
/**
 * Design 2 · Walkthrough (Figma 16:146; tablet 44:726; mobile 44:965).
 * A sticky stage renders the eight Figma scene renders; scroll walks from one into the next
 * (see WalkStage). Copy, hotspots, header and chapter bar follow the frames.
 */
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images } from "@/lib/images";
import { walkthrough as W } from "@/lib/motion.config";
import { CloseIcon } from "@/components/ui/icons";
import { MobileMenu } from "@/components/ui/header";
import { useVisit } from "@/components/ui/VisitDialog";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { chapters, cutawayBox, sceneXform, toScreen, type Chapter, type Hotspot } from "./walkthrough.config";
import { DWELL } from "./WalkStage";

const WalkStage = dynamic(() => import("./WalkStage"), { ssr: false });
const N = chapters.length;
const SPAN = N - 0.45; // the last chapter keeps a short rest before the footer
const ease = [0.2, 0.7, 0.2, 1] as const;

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

/* ── D2 / Hotspot: brass orb with flat rings + frosted label ─────────────── */
export function HotspotPin({ h, i, onTap, active = false, showLabel = true }: { h: Hotspot; i: number; onTap: (h: Hotspot) => void; active?: boolean; showLabel?: boolean }) {
  const left = h.side === "left";
  return (
    <motion.div
      className="absolute"
      style={{ left: `${h.x}%`, top: `${h.y}%` }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.18 } }}
      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.35 + i * 0.12 }}
    >
      <button
        type="button"
        aria-label={`${h.title}: ${h.note}`}
        onClick={() => onTap(h)}
        className="group relative -ml-[32px] -mt-[18px] grid h-9 w-16 place-items-center"
      >
        {active ? (
          <span aria-hidden className="grid size-[34px] place-items-center rounded-full bg-cream shadow-[0_0_0_6px_rgba(248,244,236,.18),0_6px_16px_rgba(0,0,0,.35)]">
            <span className="size-3 rounded-full bg-brass" />
          </span>
        ) : (
          <>
            <span aria-hidden className="absolute inset-x-0 top-1/2 h-[26px] -translate-y-1/2 rounded-[50%] border border-brass/70" />
            <span aria-hidden className="absolute left-1/2 top-1/2 h-[16px] w-[42px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-brass/80" />
            <span aria-hidden className="absolute inset-x-0 top-1/2 h-[26px] -translate-y-1/2 rounded-[50%] border border-brass" style={{ animation: `ring-pulse 2.6s ease-out ${i * 0.5}s infinite` }} />
            <span
              aria-hidden
              className="relative -mt-1 size-[18px] rounded-full shadow-[0_0_14px_3px_rgba(231,196,116,.55)] transition-transform duration-300 group-hover:scale-110"
              style={{ background: "radial-gradient(circle at 36% 30%, #fff7dc 0%, #ecc87a 30%, #c09040 62%, #6e4c19 100%)" }}
            />
          </>
        )}
      </button>
      {showLabel && (
        <motion.div
          initial={{ opacity: 0, x: left ? 8 : -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.5 + i * 0.12, ease }}
          className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-[8px] border border-white/25 bg-[rgba(20,42,68,.58)] px-4 py-[9px] text-cream shadow-[0_8px_24px_rgba(8,20,36,.35)] backdrop-blur-[14px] tablet:block ${left ? "right-[26px]" : "left-[40px]"}`}
        >
          <p className="text-[15px] font-semibold leading-[1.3]">{h.title}</p>
          <p className="mt-0.5 text-[13px] leading-[1.35] tracking-[0.02em] text-cream/85">{h.note}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ── Buttons ─────────────────────────────────────────────── */
function Cta({ cta, onCta }: { cta: NonNullable<Chapter["ctas"]>[number]; onCta: (k: string) => void }) {
  const solid = cta.style === "solid";
  return (
    <button
      type="button"
      onClick={() => onCta(cta.kind)}
      className={`inline-flex min-h-[52px] desktop:min-h-[56px] items-center gap-3 rounded-full px-[30px] text-[15px] desktop:text-[16px] font-semibold transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 ${
        solid ? "bg-cream text-ink shadow-[0_8px_24px_rgba(8,20,36,.25)] hover:shadow-[0_12px_30px_rgba(8,20,36,.35)]" : "border-[1.4px] border-cream text-cream hover:bg-cream/10"
      }`}
    >
      {cta.label}
      {cta.kind !== "call" && <Arrow />}
    </button>
  );
}

/* ── Chapter copy: eyebrow fades, title words rise out of a blur, body follows ─ */
function ChapterCopy({ c, onCta }: { c: Chapter; onCta: (k: string) => void }) {
  const words = c.title.split(" ");
  const size =
    c.layout === "hero" ? "text-[34px] tablet:text-[52px] desktop:text-[64px]"
    : c.layout === "side" ? "text-[30px] tablet:text-[40px] desktop:text-[44px]"
    : "text-[30px] tablet:text-[44px] desktop:text-[52px]";
  return (
    <motion.div
      key={c.id}
      className={c.layout === "hero" ? "max-w-[820px]" : c.layout === "side" ? "max-w-[400px]" : "max-w-[660px]"}
      initial="in"
      animate="show"
      exit={{ y: -20, opacity: 0, transition: { duration: 0.28, ease: [0.55, 0, 1, 0.45] } }}
      variants={{ in: {}, show: {} }}
    >
      <motion.p
        className="text-[12px] desktop:text-[13px] font-semibold uppercase tracking-[0.2em] text-brass"
        variants={{ in: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
      >
        {c.eyebrow}
      </motion.p>
      <h2 className={`mt-3 desktop:mt-4 font-display leading-[1.08] text-cream [text-shadow:0_2px_24px_rgba(8,20,36,.35)] ${size}`}>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              in: { opacity: 0, y: 22, filter: `blur(${W.titleBlur}px)` },
              show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, delay: 0.08 + i * 0.045, ease } },
            }}
          >
            {w}&nbsp;
          </motion.span>
        ))}
      </h2>
      <motion.p
        className="mt-4 desktop:mt-5 max-w-[560px] text-[15px] tablet:text-[18px] desktop:text-[20px] leading-[1.6] text-cream/95"
        variants={{ in: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 + words.length * 0.045 } } }}
      >
        {c.body}
      </motion.p>
      {c.ctas && (
        <motion.div
          className={`mt-6 desktop:mt-8 flex gap-3 tablet:gap-4 ${c.layout === "hero" ? "flex-col items-start tablet:flex-row" : "flex-wrap"}`}
          variants={{ in: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.45 + words.length * 0.045 } } }}
        >
          {c.ctas.map((x) => <Cta key={x.label} cta={x} onCta={onCta} />)}
        </motion.div>
      )}
    </motion.div>
  );
}

/** Scene 8: Sukham membership badge. */
function MemberBadge() {
  return (
    <div className="rounded-[14px] border border-brass/80 bg-[rgba(17,45,72,.55)] px-7 py-5 text-cream backdrop-blur-[10px]">
      <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-brass">Sukham</p>
      <p className="mt-1 font-display text-[20px] desktop:text-[22px] leading-tight text-brass">Lifetime Premium Member</p>
      <p className="mt-1.5 text-[14px] text-cream/90">With every Purnatv villa</p>
    </div>
  );
}

/* ── Reduced motion / no WebGL: stacked scenes with static labels ─ */
function Stills({ onCta }: { onCta: (k: string) => void }) {
  return (
    <div className="on-dark bg-sky-night">
      {chapters.map((c) => (
        <section key={c.id} id={`wt-${c.id}`} className="relative min-h-[100svh] overflow-hidden">
          {c.frame === "box" ? (
            <div className="absolute inset-x-5 top-[18%] aspect-[16/9] desktop:left-[31%] desktop:right-[1%] desktop:top-[13%]">
              <Image src={images[c.image].src} alt={images[c.image].alt} fill sizes="70vw" className="object-contain" />
            </div>
          ) : (
            <Image src={images[c.image].src} alt={images[c.image].alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: `${(c.anchor?.[0] ?? 0.5) * 100}% 50%` }} />
          )}
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[rgba(17,45,72,.9)] to-transparent" />
          <div className={`relative mx-auto flex min-h-[100svh] max-w-[1440px] px-5 tablet:px-10 desktop:px-20 ${c.layout === "hero" || c.layout === "side" ? "items-start pt-[120px] desktop:pt-[150px]" : "items-end pb-24"}`}>
            <div>
              {c.layout === "finale" && <div className="mb-10 inline-block"><MemberBadge /></div>}
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brass">{c.eyebrow}</p>
              <h2 className="mt-3 max-w-[700px] font-display text-[34px] desktop:text-[52px] leading-[1.08] text-cream">{c.title}</h2>
              <p className="mt-4 max-w-[560px] text-[17px] desktop:text-[20px] leading-[1.6] text-cream/95">{c.body}</p>
              {c.ctas && <div className="mt-6 flex flex-wrap gap-3">{c.ctas.map((x) => <Cta key={x.label} cta={x} onCta={onCta} />)}</div>}
              {c.hotspots && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {c.hotspots.map((h) => (
                    <li key={h.title} className="rounded-[8px] border border-white/25 bg-[rgba(20,42,68,.58)] px-4 py-2 text-cream backdrop-blur">
                      <p className="text-[14px] font-semibold">{h.title}</p>
                      <p className="text-[13px] text-cream/85">{h.note}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <p className="absolute right-5 top-[96px] text-[11px] text-cream/85 tablet:right-10 desktop:right-20">Artist’s impression · 3D render</p>
        </section>
      ))}
    </div>
  );
}

export default function WalkthroughPage() {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const copyBox = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState<number | null>(0);
  const [current, setCurrent] = useState(0);
  const [sheet, setSheet] = useState<Hotspot | null>(null);
  const [mode, setMode] = useState<"pending" | "walk" | "stills">("pending");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [view, setView] = useState({ w: 1440, h: 900 });
  const progress = useRef(0);
  const visit = useVisit();

  // The walk needs WebGL and welcome motion; otherwise stacked stills.
  useEffect(() => {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") ?? c.getContext("webgl");
    setMode(!gl || prefersReducedMotion() ? "stills" : "walk");
    const onResize = () => setView({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Pause rendering once the tour has scrolled away.
  useEffect(() => {
    if (mode !== "walk" || !track.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(track.current);
    return () => io.disconnect();
  }, [mode]);

  const goTo = (i: number) => {
    if (mode === "stills") return scrollToTarget(`#wt-${chapters[Math.max(0, Math.min(N - 1, i))].id}`);
    const el = track.current!;
    const total = el.offsetHeight - window.innerHeight;
    scrollToTarget(el.offsetTop + (Math.max(0, Math.min(N - 1, i)) / SPAN) * total + 4, { duration: 2.4 });
  };
  const onCta = (k: string) => (k === "skip" ? goTo(N - 1) : visit());

  useGSAP(
    () => {
      if (mode !== "walk") return;
      const fill = bar.current!.querySelectorAll<HTMLElement>(".wt-fill");
      let lastSettled: number | null = 0;
      let lastCurrent = 0;
      const render = (pAll: number) => {
        const i = Math.min(N - 1, Math.floor(pAll));
        const local = pAll - i;
        progress.current = pAll;
        const set = i >= N - 1 || local < DWELL - 0.02 ? i : null;
        if (set !== lastSettled) { lastSettled = set; setSettled(set); }
        const cur = local > 0.7 && i < N - 1 ? i + 1 : i;
        if (cur !== lastCurrent) { lastCurrent = cur; setCurrent(cur); }
        // the copy drifts with the camera while its chapter rests, and thins out as the camera moves on
        if (copyBox.current) {
          const f = i >= N - 1 ? 0 : Math.min(1, local / (DWELL - 0.02));
          const lift = chapters[i].layout === "hero" ? 10 : 36; // the hero sits under the header: barely drift
          copyBox.current.style.transform = `translate3d(0, ${(-f * lift).toFixed(1)}px, 0)`;
          copyBox.current.style.opacity = String(1 - Math.max(0, (f - 0.85) / 0.15) * 0.5);
        }
        const frac = Math.min(1, (Math.min(pAll, N - 1) + 1) / N);
        fill.forEach((f) => { f.style.transform = `scaleX(${frac})`; });
      };
      ScrollTrigger.create({ trigger: track.current, start: "top top", end: "bottom bottom", scrub: true, onUpdate: (self) => render(self.progress * SPAN) });
      render(0);

      // Keyboard: Page Down, Space and arrows move one chapter
      const onKey = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement;
        if (t.closest("input,textarea,select,[role=dialog]")) return;
        const p = progress.current;
        const prev = p % 1 > 0.05 ? Math.floor(p) : Math.floor(p) - 1;
        if (["PageDown", "ArrowDown"].includes(e.key) || (e.key === " " && !e.shiftKey)) { e.preventDefault(); goTo(Math.floor(p) + 1); }
        if (["PageUp", "ArrowUp"].includes(e.key) || (e.key === " " && e.shiftKey)) { e.preventDefault(); goTo(Math.max(0, prev)); }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    },
    { dependencies: [mode] },
  );

  const nav = [
    { label: "The Estate", href: "#wt-approach" },
    { label: "Villas", href: "#wt-villa" },
    { label: "Wellness", href: "#wt-visit" },
    { label: "Location", href: "#wt-arrival" },
  ];
  const header = <Header nav={nav} />;
  if (mode === "stills") return (<>{header}<Stills onCta={onCta} /><Footer /></>);

  const c = settled !== null ? chapters[settled] : null;
  const desk = view.w >= 1024;
  // hotspots: image % → screen % for the current scene
  const pins = c?.hotspots && (desk || c.layout !== "hero")
    ? (() => {
        const im = images[c.image];
        const x = sceneXform(c, view.w, view.h, im.width / im.height);
        return c.hotspots.map((h) => {
          const [sx, sy] = toScreen(x, h.x / 100, h.y / 100);
          return { ...h, x: sx * 100, y: sy * 100 };
        });
      })()
    : [];
  const box = cutawayBox(view.w, view.h);
  const copyPos =
    !c ? ""
    : c.layout === "hero" ? "top-[118px] tablet:top-[140px] desktop:top-[150px]"
    : c.layout === "side" ? (desk ? "top-[200px]" : "")
    : "bottom-[84px] tablet:bottom-[110px] desktop:bottom-[118px]";
  const sideMobileTop = c?.layout === "side" && !desk ? { top: box.top + box.h + 28 } : undefined;

  return (
    <>
      {header}
      <div ref={track} className="relative" style={{ height: `${SPAN * W.vhPerChapter + 100}vh` }}>
        {/* anchors for the nav and the chapter bar */}
        {chapters.map((ch, i) => (
          <div key={ch.id} id={`wt-${ch.id}`} aria-hidden className="pointer-events-none absolute left-0 h-px w-px" style={{ top: `calc(${i * W.vhPerChapter}vh + 4px)` }} />
        ))}
        <div className="on-dark sticky top-0 h-[100svh] overflow-hidden bg-sky-night">
          <div className="absolute inset-0">
            {mode === "walk" && <WalkStage progress={progress} active={active} reduced={false} onReady={() => setReady(true)} layer={layer} />}
          </div>
          {/* scene 6: the villa as a live 3D model over the cutaway render */}
          {/* Figma: navy wash at the top for the nav, deeper navy at the bottom for the copy */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-44 bg-gradient-to-b from-[rgba(17,45,72,.55)] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[64%] bg-gradient-to-t from-[rgba(17,45,72,.92)] via-[rgba(17,45,72,.45)] to-transparent" />
          <div className={`pointer-events-none absolute inset-y-0 left-0 z-[4] w-[70%] bg-gradient-to-r from-[rgba(17,45,72,.45)] to-transparent transition-opacity duration-700 ${c?.layout === "hero" ? "opacity-100" : "opacity-60"}`} />

          {/* hotspots: scaled with the scene's resting push */}
          <div ref={layer} className="pointer-events-none absolute inset-0 z-[5] will-change-transform [&_button]:pointer-events-auto">
            <AnimatePresence>
              {c && ready && pins.map((h, i) => (
                <HotspotPin
                  key={`${c.id}-${i}`}
                  h={h}
                  i={i}
                  active={c.frame === "box" && h.side === "left"}
                  showLabel={view.w >= 600}
                  onTap={(x) => view.w < 600 && setSheet(x)}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* chapter copy */}
          <div className="pointer-events-none absolute inset-0 z-[6] mx-auto max-w-[1440px] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
            <div className={`absolute inset-x-5 tablet:inset-x-10 desktop:inset-x-20 ${copyPos}`} style={sideMobileTop}>
              <div ref={copyBox} className="will-change-transform">
              <AnimatePresence mode="wait">
                {c && ready && (
                  <motion.div key={c.id} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
                    {c.layout === "finale" && (
                      <motion.div
                        className="mb-8 hidden tablet:inline-block desktop:absolute desktop:-top-[330px] desktop:mb-0"
                        initial={{ x: -80, opacity: 0 }}
                        animate={{ x: 0, opacity: 1, boxShadow: ["0 0 0 0 rgba(199,162,91,0)", "0 0 36px 6px rgba(199,162,91,.45)", "0 0 0 0 rgba(199,162,91,0)"] }}
                        transition={{ x: { type: "spring", stiffness: 240, damping: 26 }, boxShadow: { duration: 1.6, delay: 0.5 } }}
                        style={{ borderRadius: 14 }}
                      >
                        <MemberBadge />
                      </motion.div>
                    )}
                    <ChapterCopy c={c} onCta={onCta} />
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </div>
          </div>

          <p className="absolute right-5 top-[84px] tablet:right-10 desktop:right-20 desktop:top-[104px] z-[6] text-[11px] text-cream/90">Artist’s impression · 3D render</p>

          {/* scroll cue */}
          <button
            type="button"
            onClick={() => (current >= N - 1 ? scrollToTarget(0, { duration: 2.4 }) : goTo(current + 1))}
            className="absolute bottom-[80px] right-5 tablet:right-10 desktop:right-20 z-[7] hidden tablet:inline-flex min-h-11 items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-cream"
          >
            {current >= N - 1 ? "Back to the start" : "Scroll to continue"}
            <motion.span aria-hidden animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
              <Arrow className={current >= N - 1 ? "-rotate-90" : "rotate-90"} />
            </motion.span>
          </button>

          {/* loading veil */}
          <AnimatePresence>
            {!ready && (
              <motion.div className="absolute inset-0 z-[8] grid place-items-center bg-sky-night text-cream" exit={{ opacity: 0, transition: { duration: 0.9 } }}>
                <div className="flex flex-col items-center gap-4">
                  <p className="font-display text-[22px] tracking-[0.3em]">PURNATV</p>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sky-100">Preparing the walkthrough</p>
                  <span aria-hidden className="h-px w-40 overflow-hidden bg-cream/20"><span className="block h-full w-1/3 bg-brass" style={{ animation: "drift 1.4s ease-in-out infinite alternate" }} /></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* D2 / Chapter bar */}
          <div ref={bar} className="absolute inset-x-0 bottom-0 z-[7] mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pb-5 desktop:pb-[18px]">
            <div className="relative h-px bg-cream/30"><div className="wt-fill absolute inset-0 origin-left scale-x-0 bg-brass transition-transform duration-150" /></div>
            <nav aria-label="Chapters" className="mt-3 hidden desktop:flex justify-between">
              {chapters.map((ch, i) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === current ? "step" : undefined}
                  className={`min-h-[30px] text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${i === current ? "text-brass" : "text-cream/75 hover:text-cream"}`}
                >
                  {String(i + 1).padStart(2, "0")}&nbsp;&nbsp;{ch.label}
                </button>
              ))}
            </nav>
            <div className="mt-3 flex items-center justify-between desktop:hidden text-[12px] font-semibold uppercase tracking-[0.2em]">
              <span aria-live="polite" className="text-brass">{String(current + 1).padStart(2, "0")} / 08 · {chapters[current].label}</span>
              <span className="text-cream">Scroll ↓</span>
            </div>
          </div>
        </div>
      </div>

      {/* mobile: hotspot label in a bottom sheet */}
      <AnimatePresence>
        {sheet && (
          <motion.div className="fixed inset-0 z-[90] bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={sheet.title} className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-sky-night p-6 text-cream" initial={{ y: 200 }} animate={{ y: 0 }} exit={{ y: 200 }} transition={{ type: "spring", stiffness: 260, damping: 26 }} onClick={(e) => e.stopPropagation()}>
              <button type="button" autoFocus aria-label="Close" onClick={() => setSheet(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-cream/30"><CloseIcon /></button>
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-brass">{sheet.title}</p>
              <p className="mt-2 text-[17px] text-sky-100">{sheet.note}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 tablet:px-10 desktop:px-20 py-8 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className="font-display text-[20px] tracking-[0.26em] text-ink">PURNATV</p>
        <p className="text-[14px] text-graphite">Sukham Wellness Village, Santala Devi Road, Dehradun · RERA No. [ ] · Images are artist’s impressions</p>
      </div>
    </footer>
  );
}

/* ── D2 / Header (Figma: wordmark, five links, cream "Book a visit" pill) ─ */
function Header({ nav }: { nav: { label: string; href: string }[] }) {
  const visit = useVisit();
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToTarget(href, { duration: 2.4 }); };
  const pill = "inline-flex min-h-11 items-center rounded-full bg-cream px-[22px] text-[15px] desktop:text-[16px] font-semibold text-ink shadow-[0_6px_18px_rgba(8,20,36,.2)] transition-transform duration-300 hover:-translate-y-0.5";
  const link = "relative text-[16px] font-semibold tracking-[0.03em] after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 hover:after:scale-x-100";
  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-5 tablet:px-10 desktop:px-20 text-cream">
        <a href="#wt-arrival" onClick={go("#wt-arrival")} className="font-display text-[19px] tablet:text-[22px] tracking-[0.3em]">PURNATV</a>
        <nav aria-label="Main" className="hidden desktop:flex items-center gap-[33px]">
          {nav.map((l) => <a key={l.label} href={l.href} onClick={go(l.href)} className={link}>{l.label}</a>)}
          <button type="button" onClick={visit} className={link}>Contact</button>
          <button type="button" onClick={visit} className={pill}>Book a visit</button>
        </nav>
        <div className="flex items-center gap-3 desktop:hidden">
          <MobileMenu
            links={[...nav, { label: "Contact", href: "#wt-visit" }]}
            tone="dark"
            sheetClass="bg-sky-night text-cream"
            buttonClass="grid size-11 place-items-center rounded-full border border-cream/50 bg-white/10 backdrop-blur-sm"
            wordmark={<span className="font-display text-[19px] tracking-[0.3em]">PURNATV</span>}
          />
          <button type="button" onClick={visit} className={`${pill} hidden tablet:inline-flex`}>Book a visit</button>
        </div>
      </div>
    </header>
  );
}
