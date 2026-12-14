"use client";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images } from "@/lib/images";
import { forma } from "@/lib/motion.config";
import { BevelPill } from "@/components/ui/Buttons";
import { useVisit } from "@/components/ui/VisitDialog";

/**
 * Roofline polygon in IMAGE space (1536 × 1024), traced from the Figma
 * "Villa silhouette (mask)" vectors. The desktop (1440), tablet (834) and mobile (390)
 * masks all land on this same line once mapped back through object-fit: cover,
 * so one polygon keeps the roof in front of the wordmark at every size.
 */
const IMG = { w: 1536, h: 1024 };
const ROOF: [number, number][] = [
  [0, 516.3],
  [1286.4, 644.3],
  [1286.4, 704],
  [1224.5, 711.5],
  [1224.5, 1024],
  [0, 1024],
];

function coverMap(W: number, H: number) {
  const s = Math.max(W / IMG.w, H / IMG.h);
  const dx = (W - IMG.w * s) / 2;
  const dy = (H - IMG.h * s) / 2;
  return (x: number, y: number) => [dx + x * s, dy + y * s] as const;
}

export default function FormaHero() {
  const root = useRef<HTMLElement>(null);
  const villa = useRef<HTMLDivElement>(null);
  const visit = useVisit();

  // Map the image-space roofline into the live hero box.
  useLayoutEffect(() => {
    const el = root.current!;
    const apply = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const map = coverMap(W, H);
      const pts = ROOF.map(([x, y]) => map(x, y));
      // extend the last points past the bottom/left edge so object-cover crops never leave a gap
      const poly = pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",");
      villa.current!.style.clipPath = `polygon(${poly})`;
      el.style.setProperty("--roof-y", `${map(0, ROOF[0][1])[1].toFixed(1)}px`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(q(".fh-word"), { opacity: 1 });
      if (prefersReducedMotion()) return;
      const f = forma.heroIntro;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(q(".fh-intro"), { scale: f.photoScaleFrom }, { scale: 1, duration: 1.4 }, 0)
        .fromTo(q(".fh-word"), { yPercent: f.wordmarkYPercent }, { yPercent: 0, duration: f.wordmarkDur }, f.wordmarkDelay)
        .fromTo(q(".fh-chrome"), { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, f.chromeDelay);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 600px)", () => {
        const s = forma.heroScroll;
        // Pin the hero; the next section (a sheet with a 24 px top radius) slides up over it.
        gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=100%", pin: true, pinSpacing: false, scrub: 1 },
        })
          .to(q(".fh-zoom"), { scale: s.photoTo, ease: "none", duration: 0.6 }, 0)
          .to(q(".fh-wordmove"), { yPercent: s.wordmarkY, ease: "none", duration: 0.6 }, 0)
          .to(q(".fh-villamove"), { yPercent: s.villaY, ease: "none", duration: 0.6 }, 0)
          .to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-label="Purnatv — private luxury villas"
      className="relative z-0 h-[100svh] min-h-[560px] tablet:min-h-[600px] w-full overflow-hidden bg-[#e9c9a0]"
    >
      {/* z1 · photo */}
      <div className="fh-zoom absolute inset-0 will-change-transform">
        <div className="fh-intro absolute inset-0">
          <Image src={images.heroWordmark.src} alt={images.heroWordmark.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>

      {/* z2 · wordmark, sitting on the roofline */}
      <div className="fh-wordmove pointer-events-none absolute inset-x-0 top-0 z-[2] will-change-transform">
        <p
          aria-hidden
          className="fh-word absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-bold leading-none tracking-[-0.02em] text-ink text-[19vw] desktop:text-[min(19.17vw,276px)] opacity-0"
          style={{ top: "calc(var(--roof-y, 50vh) - 0.56em)" }}
        >
          PURNATV
        </p>
      </div>

      {/* z3 · villa cut-out: the same photo clipped to the roofline */}
      <div className="fh-zoom fh-villamove pointer-events-none absolute inset-0 z-[3] will-change-transform" aria-hidden>
        <div ref={villa} className="fh-intro absolute inset-0">
          <Image src={images.heroWordmark.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </div>

      <h1 className="sr-only">Purnatv — where the mountains meet the river. Private luxury villas, Dehradun.</h1>


      {/* taglines */}
      <div className="absolute inset-x-0 top-[100px] tablet:top-[120px] desktop:top-[150px] z-[4] mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-[176px] text-[14px] tablet:text-[16px] font-semibold leading-[1.35] text-ink">
        <p className="fh-chrome hidden tablet:block absolute left-10 desktop:left-[176px]">Mountains on one side.<br />The river on the other.</p>
        <p className="fh-chrome text-center tablet:hidden desktop:block desktop:absolute desktop:left-1/2 desktop:-translate-x-1/2">
          <span className="desktop:hidden">Private luxury villas · Dehradun</span>
          <span className="hidden desktop:inline">Private luxury villas<br />Dehradun, Uttarakhand</span>
        </p>
        <p className="fh-chrome hidden tablet:block absolute right-10 desktop:right-[176px] text-right">Lifetime wellness<br />at Sukham.</p>
      </div>

      {/* mobile call to action */}
      <div className="fh-chrome absolute inset-x-0 bottom-12 z-[4] flex justify-center tablet:hidden">
        <BevelPill variant="cream" onClick={visit}>Book a private visit</BevelPill>
      </div>

      <p className="fh-chrome absolute bottom-3 right-5 tablet:right-10 desktop:right-[40px] z-[4] text-[11px] desktop:text-[12px] font-medium text-cream [text-shadow:0_1px_6px_rgba(0,0,0,.45)]">
        Artist’s impression
      </p>
    </section>
  );
}
