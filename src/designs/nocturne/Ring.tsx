"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";
import { nocturne } from "@/lib/motion.config";

/** D3 / Ring card data (11:126), in Figma order; card 3 faces the camera. */
const cards: { image: ImageKey; eyebrow: string; title: string }[] = [
  { image: "ridgeVilla", eyebrow: "Mountain view", title: "The Ridge Villa" },
  { image: "livingDusk", eyebrow: "Living room", title: "Inside the Ridge Villa" },
  { image: "blueHourVilla", eyebrow: "Mountain & river view", title: "[Third villa type]" },
  { image: "mountainSide", eyebrow: "Infinity-edge pool", title: "The deck" },
  { image: "riverVilla", eyebrow: "River view", title: "The River Villa" },
];
const N = cards.length;
const wrap = (d: number) => ((((d + N / 2) % N) + N) % N) - N / 2;

/** Piecewise pose from Figma: centre 0°/0; sides ±26°, z −90, x ±240; far ±48°, z −260, x ±510, 45% dim. */
function pose(d: number, mobile: boolean) {
  const a = Math.abs(d);
  const s = Math.sign(d);
  const lerp = (p: number[], t: number) => (t <= 1 ? p[0] + (p[1] - p[0]) * t : p[1] + (p[2] - p[1]) * Math.min(t - 1, 1.5));
  const rot = mobile ? lerp([0, 32, 56], a) : lerp([0, 26, 48], a);
  const z = mobile ? lerp([0, -120, -300], a) : lerp([0, -90, -260], a);
  const x = mobile ? lerp([0, 190, 330], a) : lerp([0, 240, 510], a);
  const dim = Math.min(1, a / 2) * 0.45;
  return { rotateY: s * rot, z, x: s * x, dim, zIndex: 10 - Math.round(a * 2) };
}

export default function Ring() {
  const stage = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const pos = useMotionValue(2); // continuous ring position
  const [, force] = useState(0);
  const [active, setActive] = useState(2);
  const [mobile, setMobile] = useState(false);
  const base = useRef(2);
  const scrollShift = useRef(0);

  useMotionValueEvent(pos, "change", (v) => {
    force((n) => n + 1);
    const a = ((Math.round(v) % N) + N) % N;
    setActive(a);
  });

  useEffect(() => {
    const m = window.matchMedia("(max-width: 599px)");
    const on = () => setMobile(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  const snapTo = (target: number) => animate(pos, target, { type: "spring", stiffness: 120, damping: 20 });

  // While the section is pinned (150vh), scroll also advances the ring one card per 30vh.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 600px)", () => {
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: `+=${nocturne.ring.pinVh}%`,
        pin: true,
        onUpdate: (self) => {
          const shift = Math.floor((self.progress * nocturne.ring.pinVh) / nocturne.ring.vhPerCard) ;
          const capped = Math.min(shift, N - 1);
          if (capped !== scrollShift.current) {
            scrollShift.current = capped;
            snapTo(base.current + capped - 2);
          }
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drag / swipe with inertia, then snap to the nearest card.
  const drag = useRef<{ x: number; p: number; t: number; v: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    pos.stop();
    drag.current = { x: e.clientX, p: pos.get(), t: performance.now(), v: 0 };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const w = mobile ? 220 : 300;
    const now = performance.now();
    const np = d.p - (e.clientX - d.x) / w;
    d.v = (np - pos.get()) / Math.max(1, now - d.t);
    d.t = now;
    pos.set(np);
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const projected = pos.get() + d.v * 220; // inertia
    const target = Math.round(projected);
    base.current = target - scrollShift.current + 2;
    snapTo(target);
  };
  const step = (n: number) => {
    const target = Math.round(pos.get()) + n;
    base.current = target - scrollShift.current + 2;
    snapTo(target);
  };

  const p = pos.get();
  return (
    <section ref={section} id="villas" aria-roledescription="carousel" aria-label="The residences" className="on-dark relative z-10 bg-nocturne-deep">
      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col items-center justify-center gap-10 desktop:gap-12 py-16 desktop:pt-10 desktop:pb-32">
        <div className="flex flex-col items-center gap-4 text-center px-5">
          <p className="eyebrow text-brass">The residences</p>
          <h2 className="font-display text-[34px] tablet:text-[48px] leading-[1.16] text-cream">Choose your view.</h2>
        </div>
        <div
          ref={stage}
          tabIndex={0}
          role="group"
          aria-label="Villa carousel: drag, swipe or use the arrow keys"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="relative h-[440px] tablet:h-[520px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1200px] rounded-2xl"
        >
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {cards.map((c, i) => {
              const d = wrap(i - p);
              const ps = pose(d, mobile);
              const isActive = i === active;
              const hidden = Math.abs(d) > 2.4;
              return (
                <div
                  key={c.title}
                  aria-hidden={!isActive}
                  className="absolute left-1/2 top-1/2 h-[360px] w-[240px] tablet:h-[400px] tablet:w-[280px] -ml-[120px] -mt-[180px] tablet:-ml-[140px] tablet:-mt-[200px] overflow-hidden rounded-2xl shadow-xl"
                  style={{
                    transform: `translateX(${ps.x}px) translateZ(${ps.z}px) rotateY(${ps.rotateY}deg)`,
                    zIndex: ps.zIndex,
                    opacity: hidden ? 0 : 1,
                    visibility: hidden ? "hidden" : "visible",
                  }}
                >
                  <Image src={images[c.image].src} alt={isActive ? images[c.image].alt : ""} fill sizes="280px" draggable={false} className="object-cover pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-[rgba(17,45,72,0)] to-[rgba(17,45,72,.92)]" />
                  <div className="absolute inset-0 bg-black transition-opacity" style={{ opacity: ps.dim }} />
                  <motion.div
                    className="absolute bottom-7 left-[22px] right-4 flex flex-col gap-1.5"
                    animate={{ y: isActive ? -8 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  >
                    <span className="eyebrow text-brass">{c.eyebrow}</span>
                    <span className="font-display text-[21px] leading-[1.25] text-cream">{c.title}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
        {/* D3 / Pager */}
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous villa" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full border border-cream/30 text-cream hover:border-brass hover:text-brass transition-colors">‹</button>
          <div className="flex items-center gap-[10px]" aria-live="polite">
            {cards.map((c, i) => (
              <button
                key={c.title}
                type="button"
                aria-label={`Show ${c.title}`}
                aria-current={i === active}
                onClick={() => step(wrap(i - Math.round(pos.get())))}
                className="grid h-11 place-items-center"
              >
                {i === active ? (
                  <motion.span layoutId="pager-bar" className="block h-2 w-7 rounded bg-brass" transition={{ type: "spring", stiffness: 260, damping: 26 }} />
                ) : (
                  <span className="block size-2 rounded bg-cream/35" />
                )}
              </button>
            ))}
            <span className="sr-only">{`Showing ${cards[active].title}, ${active + 1} of ${N}`}</span>
          </div>
          <button type="button" aria-label="Next villa" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full border border-cream/30 text-cream hover:border-brass hover:text-brass transition-colors">›</button>
        </div>
      </div>
    </section>
  );
}
