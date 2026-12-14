"use client";
/**
 * Monolith cloud scroll effect. Real-looking cumulus (public/img/monolith/clouds, rendered once
 * with SVG fractal-noise displacement) in depth layers: far clouds lag behind the scroll, near
 * clouds rush outward and past the camera, so scrolling feels like flying through them.
 * Each cloud is three nested layers: scroll motion (GSAP), entrance motion, and a slow CSS float.
 */
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const CLOUDS = {
  bank1: { src: "/img/monolith/clouds/cloud-bank1.webp", w: 2080, h: 561 },
  bank2: { src: "/img/monolith/clouds/cloud-bank2.webp", w: 2097, h: 504 },
  puff1: { src: "/img/monolith/clouds/cloud-puff1.webp", w: 1039, h: 564 },
  puff2: { src: "/img/monolith/clouds/cloud-puff2.webp", w: 1044, h: 519 },
} as const;

export function Cloud({
  k,
  className = "",
  flip = false,
  float = 0,
  opacity = 1,
  priority = false,
  fade = false,
}: {
  k: keyof typeof CLOUDS;
  className?: string;
  flip?: boolean;
  /** seconds of phase offset for the slow float; NaN = no float */
  float?: number;
  opacity?: number;
  priority?: boolean;
  /** fade the lower edge out, for clouds a section's edge would otherwise cut in a straight line */
  fade?: boolean;
}) {
  const c = CLOUDS[k];
  return (
    <div aria-hidden className={`pointer-events-none absolute will-change-transform ${className}`}
      style={fade ? { maskImage: "linear-gradient(180deg, #000 45%, transparent 85%)", WebkitMaskImage: "linear-gradient(180deg, #000 45%, transparent 85%)" } : undefined}
    >
      <div className="cloud-in">
        <div style={Number.isNaN(float) ? undefined : { animation: `cloud-float 14s ease-in-out ${-float}s infinite alternate` }} className="motion-reduce:!animate-none">
          <Image
            src={c.src}
            alt=""
            width={c.w}
            height={c.h}
            priority={priority}
            sizes="(min-width:1024px) 100vw, 150vw"
            className="h-auto w-full select-none"
            style={{ opacity, transform: flip ? "scaleX(-1)" : undefined }}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

/** A bank of cloud on the seam between the sky hero and the navy section: you scroll down through it. */
export function CloudSeam() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "top top", scrub: true };
      gsap.fromTo(q(".seam-far"), { yPercent: -10 }, { yPercent: 35, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".seam-mid"), { yPercent: 10, xPercent: 0 }, { yPercent: -40, xPercent: -6, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".seam-near"), { yPercent: 30, scale: 1 }, { yPercent: -110, scale: 1.25, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".seam-side-l"), { xPercent: 0, yPercent: 20 }, { xPercent: -35, yPercent: -80, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".seam-side-r"), { xPercent: 0, yPercent: 20 }, { xPercent: 35, yPercent: -70, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="relative z-10 h-0 overflow-visible">
      {/* soften the sky-to-navy edge behind the see-through parts of the clouds */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[-90px] h-[90px] bg-gradient-to-b from-transparent to-monolith-navy" />
      <Cloud k="bank1" className="seam-far left-[-15vw] top-[-21vw] w-[130vw] desktop:top-[-15vw] desktop:w-[100vw] desktop:left-[0vw]" float={2} />
      <Cloud k="bank2" className="seam-mid left-[-30vw] top-[-14vw] w-[160vw] desktop:top-[-10vw] desktop:w-[120vw] desktop:left-[-10vw]" float={6} />
      <Cloud k="puff1" className="seam-side-l left-[-25vw] top-[-12vw] w-[70vw] desktop:w-[42vw] desktop:left-[-12vw]" float={9} />
      <Cloud k="puff2" className="seam-side-r right-[-25vw] top-[-10vw] w-[70vw] desktop:w-[40vw] desktop:right-[-12vw]" flip float={4} />
      <Cloud k="bank2" className="seam-near left-[-40vw] top-[-6vw] w-[180vw] desktop:top-[-4vw] desktop:w-[130vw] desktop:left-[-15vw]" flip float={11} />
    </div>
  );
}

/** Clouds rising around the closing section as it scrolls in. */
export function ClosingClouds() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true };
      gsap.fromTo(q(".cl-back"), { yPercent: 60 }, { yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".cl-front"), { yPercent: 110 }, { yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".cl-l"), { xPercent: -30, yPercent: 60 }, { xPercent: 0, yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".cl-r"), { xPercent: 30, yPercent: 60 }, { xPercent: 0, yPercent: 0, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );
  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Cloud k="bank1" className="cl-back bottom-[-4vw] left-[-20vw] w-[140vw] desktop:w-[110vw] desktop:left-[-5vw]" opacity={0.8} float={3} />
      <Cloud k="puff1" className="cl-l bottom-[2vw] left-[-18vw] w-[60vw] desktop:w-[34vw] desktop:left-[-6vw]" float={7} />
      <Cloud k="puff2" className="cl-r bottom-[4vw] right-[-18vw] w-[60vw] desktop:w-[32vw] desktop:right-[-6vw]" flip float={1} />
      <Cloud k="bank2" className="cl-front bottom-[-10vw] left-[-30vw] w-[160vw] desktop:w-[120vw] desktop:left-[-10vw]" float={5} />
    </div>
  );
}
