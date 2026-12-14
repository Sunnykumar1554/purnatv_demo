"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images } from "@/lib/images";
import { monolith } from "@/lib/motion.config";
import { highlights, villas, villaSpecLong } from "@/lib/content";
import { Reveal, SplitLines, Hairline } from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import { Button } from "@/components/ui/Buttons";
import { ArrowRight, CloseIcon } from "@/components/ui/icons";
import { HeaderShell, MobileMenu, sectionLinks } from "@/components/ui/header";
import { useVisit } from "@/components/ui/VisitDialog";
import Island from "./Island";
import { Cloud, CloudSeam, ClosingClouds } from "./Clouds";

/** Outlined Cinzel word whose letters draw their strokes (stroke-dasharray), staggered by letter. */
function OutlineWord({ text, className = "", stroke = "var(--monolith-navy)", on = "load", scrub = false, width = 1440 }: { text: string; className?: string; stroke?: string; on?: "load" | "scroll"; scrub?: boolean; width?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const spans = ref.current!.querySelectorAll("tspan");
    if (prefersReducedMotion()) return;
    gsap.fromTo(spans, { strokeDashoffset: 1600 }, {
      strokeDashoffset: 0, duration: monolith.strokeDur, ease: "power2.inOut", stagger: monolith.letterStagger,
      scrollTrigger: on === "scroll" ? { trigger: ref.current, start: "top 85%", end: "center 55%", scrub: scrub ? 1 : false, once: !scrub } : undefined,
    });
  });
  return (
    <svg ref={ref} viewBox={`0 0 ${width} 300`} className={className} aria-hidden>
      <text
        x={width / 2}
        y="250"
        textAnchor="middle"
        textLength={width - 20}
        lengthAdjust="spacingAndGlyphs"
        fontFamily="var(--font-cinzel)"
        fontWeight="700"
        fontSize="270"
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeDasharray="1600"
      >
        {text.split("").map((c, i) => <tspan key={i}>{c}</tspan>)}
      </text>
    </svg>
  );
}

function Header() {
  const visit = useVisit();
  return (
    <HeaderShell solidClass="bg-monolith-sky/80 backdrop-blur-[18px] shadow-sm">
      <div className="mx-auto flex h-[72px] desktop:h-[88px] max-w-[1440px] items-center gap-10 px-5 tablet:px-10 desktop:px-20 text-monolith-navy">
        <a href="#top" className="font-display text-[20px] desktop:text-[22px] tracking-[0.3em]">PURNATV</a>
        <span className="flex-1" />
        <nav aria-label="Main" className="hidden desktop:flex gap-8 text-[15px] font-semibold">
          {sectionLinks.map((l) => <a key={l.label} href={l.href} className="py-3 hover:text-sky-deep transition-colors">{l.label}</a>)}
        </nav>
        <button type="button" onClick={visit} className="hidden tablet:inline-flex min-h-11 items-center rounded-full bg-monolith-navy px-[22px] text-[15px] font-semibold text-cream hover:bg-ink transition-colors">Book a visit</button>
        <div className="desktop:hidden">
          <MobileMenu links={sectionLinks} sheetClass="bg-monolith-sky text-monolith-navy" wordmark={<span className="font-display text-[20px] tracking-[0.3em]">PURNATV</span>} cta={<Button onClick={visit}>Book a private visit</Button>} />
        </div>
      </div>
    </HeaderShell>
  );
}

/** D5 / Floating chip: glass chip swinging in from rotateY ±60° to ±22°, floating out of phase. */
function Chip({ side, value, label, className }: { side: -1 | 1; value: string; label: string; className: string }) {
  return (
    <div className={`mh-chip-wrap absolute z-20 [perspective:900px] ${className}`} data-side={side}>
      <div className="mh-chip" style={{ transform: `rotateY(${side * 22}deg)` }}>
        <div
          className="flex w-[220px] tablet:w-[320px] flex-col gap-2 rounded-2xl border border-white/60 bg-white/35 p-5 tablet:p-6 text-monolith-navy shadow-lg backdrop-blur-[18px]"
          style={{ animation: `float-y ${side > 0 ? 3.5 : 2.5}s ease-in-out infinite alternate` }}
        >
          <span className="font-display text-[22px] tablet:text-[28px] leading-[1.1]">{value}</span>
          <span className="text-[13px] tablet:text-[15px] font-semibold leading-[1.4] text-monolith-navy/80">{label}</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  const visit = useVisit();
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      gsap.fromTo(q(".mh-island"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.2 });
      q(".mh-chip").forEach((el) => {
        const side = Number((el.parentElement as HTMLElement).dataset.side);
        gsap.fromTo(el, { rotateY: side * 60, opacity: 0 }, { rotateY: side * 22, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.9 });
      });
      gsap.fromTo(q(".mh-copy > *"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 1.1 });
      const p = monolith.parallax;
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(q(".mh-word"), { yPercent: p.word, ease: "none", scrollTrigger: st });
      gsap.to(q(".mh-islandmove"), { yPercent: p.island, ease: "none", scrollTrigger: st });
      gsap.to(q(".mh-chip-wrap"), { yPercent: p.chips, ease: "none", scrollTrigger: st });
      // clouds: on load the near ones part from the centre; on scroll they rush past the camera
      // (outward, up, bigger, fading) while the far bank behind the island lags behind.
      ([[".mh-cloud-l", -1], [".mh-cloud-r", 1], [".mh-cloud-base", 0]] as const).forEach(([sel, side]) => {
        gsap.fromTo(q(`${sel} .cloud-in`), { xPercent: -side * 18, opacity: 0, scale: 1.08 }, { xPercent: 0, opacity: 1, scale: 1, duration: 2.2, ease: "power2.out", delay: 0.1 });
      });
      gsap.fromTo(q(".mh-cloud-far .cloud-in"), { opacity: 0 }, { opacity: 1, duration: 2, ease: "power1.out" });
      gsap.to(q(".mh-cloud-far"), { yPercent: 40, ease: "none", scrollTrigger: st });
      gsap.to(q(".mh-cloud-l"), { xPercent: -45, yPercent: -60, scale: 1.9, opacity: 0, ease: "power1.in", scrollTrigger: st });
      gsap.to(q(".mh-cloud-r"), { xPercent: 45, yPercent: -70, scale: 2.1, opacity: 0, ease: "power1.in", scrollTrigger: st });
      gsap.to(q(".mh-cloud-base"), { yPercent: -45, scale: 1.5, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || prefersReducedMotion()) return;
    const r = root.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    root.current!.querySelectorAll<HTMLElement>(".mh-chip").forEach((el) => {
      const side = Number((el.parentElement as HTMLElement).dataset.side);
      gsap.to(el, { rotateY: side * 22 + px * 16, rotateX: -py * 12, duration: 0.6, ease: "power2.out", overwrite: "auto" });
    });
  };
  return (
    <section ref={root} id="top" onPointerMove={onMove} className="relative overflow-hidden bg-monolith-sky" style={{ background: "linear-gradient(180deg, #c6e0f0 0%, #e5f1f8 70%, #f3eee4 100%)" }}>
      {/* far cloud bank, behind the island */}
      <Cloud k="bank1" priority fade className="mh-cloud-far left-[-30vw] top-[150px] w-[160vw] desktop:left-[-5vw] desktop:top-[90px] desktop:w-[110vw]" opacity={0.7} float={3} />
      <div className="relative mx-auto min-h-[805px] tablet:min-h-[1067px] desktop:min-h-[1000px] max-w-[1440px]">
        <p className="mh-copy absolute z-20 left-5 tablet:left-10 desktop:left-20 top-[92px] desktop:top-[118px] eyebrow text-monolith-navy"><span>01 — Sukham Wellness Village · Dehradun</span></p>
        {/* island sits behind the outlined word, so the outline crosses it */}
        <div className="mh-islandmove absolute left-1/2 top-[150px] tablet:top-[140px] desktop:top-[110px] w-[min(860px,110vw)] -translate-x-1/2 aspect-square">
          <div className="mh-island h-full w-full">
            <Island variant="villa" priority className="h-full w-full" />
          </div>
        </div>
        {/* small screens: the island's base fades into the page so the headline reads; clouds drift over it */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#f3eee4] via-[#f3eee4]/90 to-transparent desktop:hidden" />
        {/* near clouds, in front of the island but under the word, chips and copy */}
        <Cloud k="bank2" fade className="mh-cloud-base left-[-40vw] top-[470px] w-[180vw] tablet:top-[700px] desktop:left-[calc(50%-750px)] desktop:top-[640px] desktop:w-[1500px]" float={8} />
        <Cloud k="puff1" className="mh-cloud-l left-[-30vw] top-[300px] w-[80vw] tablet:top-[480px] desktop:left-[-120px] desktop:top-[380px] desktop:w-[560px]" float={5} />
        <Cloud k="puff2" className="mh-cloud-r right-[-30vw] top-[220px] w-[78vw] tablet:top-[400px] desktop:right-[-140px] desktop:top-[260px] desktop:w-[540px]" flip float={10} />
        <div className="mh-word pointer-events-none absolute z-20 inset-x-0 top-[170px] tablet:top-[200px] desktop:top-[150px] px-2">
          <OutlineWord text="PURNATV" className="w-full" />
        </div>
        <Chip side={-1} value="Lifetime" label="Sukham premium membership" className="left-3 top-[278px] tablet:left-10 tablet:top-[520px] desktop:left-[140px] desktop:top-[440px]" />
        <Chip side={1} value="~15 km" label="From Dehradun city" className="right-3 top-[372px] tablet:right-10 tablet:top-[600px] desktop:right-[100px] desktop:top-[490px]" />
        <div className="absolute z-20 inset-x-0 bottom-10 desktop:bottom-20 grid gap-6 px-5 tablet:px-10 desktop:grid-cols-[520px_1fr] desktop:items-end desktop:px-20">
          <div className="mh-copy"><h1 className="font-display text-[34px] tablet:text-[44px] desktop:text-[48px] leading-[1.1] text-monolith-navy">Where the mountains meet the river.</h1></div>
          <div className="mh-copy flex max-w-[380px] flex-col items-start gap-5 desktop:justify-self-end">
            <p className="text-[16px] tablet:text-[18px] leading-[1.55] text-monolith-navy/85">Private luxury villas on the Shivalik slopes of Dehradun, with lifetime premium membership of Sukham.</p>
            <Button onClick={visit}>Book a private visit</Button>
          </div>
        </div>
        <p className="absolute z-20 bottom-3 right-5 text-[11px] text-monolith-navy/70">Artist’s impression · 3D</p>
      </div>
    </section>
  );
}

function TwoViews() {
  return (
    <section id="estate" className="on-dark bg-monolith-navy text-cream">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 py-20 desktop:pt-[120px] desktop:pb-24">
        <div className="grid items-center gap-8 desktop:grid-cols-[616px_1fr] desktop:gap-16">
          <div className="flex flex-col gap-6">
            <Reveal as="p" className="eyebrow text-brass">02 — Two views</Reveal>
            <SplitLines as="h2" className="font-display text-[44px] tablet:text-[64px] desktop:text-[80px] leading-[1.06] max-w-[600px]">Two views. One horizon.</SplitLines>
            <Reveal as="p" className="max-w-[540px] text-[17px] desktop:text-[20px] leading-[1.6] text-sky-100">
              Layer upon layer of Shivalik ridges on one side; the Nun river, flowing all year, on the other. Hear it from your deck at night.
            </Reveal>
          </div>
          <Reveal y={60} className="mx-auto aspect-square w-full max-w-[600px]">
            <Island variant="deck" delay={2} shadow="rgba(4,14,28,.55)" className="h-full w-full" />
          </Reveal>
        </div>
        <div className="mt-12 desktop:mt-16">
          <Hairline color="rgba(199,162,91,.45)" />
          <dl className="grid grid-cols-2 desktop:grid-cols-4 gap-x-4 gap-y-8 pt-10">
            {highlights.map((h, i) => (
              <div key={h.label} className="flex flex-col gap-2">
                <dd className="order-first font-display text-[22px] tablet:text-[26px] leading-[1.25] text-brass"><CountUp value={h.value} delay={i * 0.08} /></dd>
                <dt className="text-[14px] leading-[1.5] text-sky-100">{h.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Sukham() {
  return (
    <section id="wellness" className="bg-stone">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 tablet:px-10 desktop:px-20 py-20 desktop:py-24 desktop:grid-cols-[600px_1fr] desktop:gap-16">
        <Reveal y={60} className="order-2 desktop:order-1 mx-auto aspect-square w-full max-w-[600px]">
          <Island variant="yoga" delay={4} shadow="rgba(60,48,30,.3)" className="h-full w-full" />
        </Reveal>
        <div className="order-1 desktop:order-2 flex flex-col items-start gap-6">
          <Reveal as="p" className="eyebrow text-sky-deep">03 — Sukham membership</Reveal>
          <SplitLines as="h2" className="font-display max-w-[600px] text-[40px] tablet:text-[56px] desktop:text-[64px] leading-[1.06] text-monolith-navy">Lifetime wellness, written into your deed.</SplitLines>
          <Reveal as="p" className="max-w-[560px] text-[17px] desktop:text-[20px] leading-[1.6] text-graphite">
            Every Purnatv home comes with lifetime premium membership of Sukham Health Care &amp; Wellness Center. Care for body and mind is part of where you live.
          </Reveal>
          <Reveal><Button variant="outline" href="#visit">Explore your privileges</Button></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Villa list: D5 / Villa row ────────────────────────────── */
function Residences() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="villas" className="bg-stone">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pt-16 desktop:pt-[120px] pb-24 desktop:pb-[120px]">
        <div className="flex flex-col gap-3 tablet:flex-row tablet:items-end tablet:justify-between">
          <SplitLines as="h2" className="font-display text-[44px] tablet:text-[64px] desktop:text-[80px] leading-[1.1] text-monolith-navy">Choose your view.</SplitLines>
          <Reveal as="p" className="eyebrow text-sky-deep">04 — The residences</Reveal>
        </div>
        <ul className="mt-10 [perspective:1400px]">
          {villas.map((v, i) => (
            <li key={v.name}>
              <Hairline color="rgba(19,47,75,.2)" delay={i * 0.12} />
              <Reveal delay={0.15 + i * 0.12} y={24}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 tablet:gap-8 rounded-2xl px-2 tablet:px-6 py-6 tablet:py-8 text-left transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] hover:bg-cream hover:shadow-xl hover:[transform:rotateX(-6deg)_translateZ(30px)] focus-visible:bg-cream"
                >
                  {/* outlined numeral, filled with brass left → right on hover */}
                  <span aria-hidden className="relative w-[64px] tablet:w-[132px] font-display text-[56px] tablet:text-[96px] leading-none">
                    <span className="text-transparent [-webkit-text-stroke:1.5px_var(--monolith-navy)]">0{i + 1}</span>
                    <span className="absolute inset-0 text-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]">0{i + 1}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-4 tablet:gap-8">
                    <motion.span layoutId={`thumb-${i}`} className="relative hidden tablet:block h-[120px] w-[180px] shrink-0 overflow-hidden rounded-xl">
                      <Image src={images[v.image].src} alt="" fill sizes="180px" className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                    </motion.span>
                    <span className="flex min-w-0 flex-col gap-1.5">
                      <span className="eyebrow !text-[12px] text-sky-deep">{v.view} · {v.status}</span>
                      <span className="font-display text-[24px] tablet:text-[32px] leading-[1.15] text-monolith-navy">{v.name}</span>
                      <span className="text-[14px] tablet:text-[15px] text-graphite">{villaSpecLong(v.bhk)}</span>
                    </span>
                  </span>
                  <span aria-hidden className="grid size-12 tablet:size-14 place-items-center rounded-full border border-monolith-navy/30 text-monolith-navy transition-colors duration-300 group-hover:bg-ink group-hover:text-cream">
                    <ArrowRight />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {/* R1 grow effect: thumbnail expands to full screen → villa page placeholder */}
      <AnimatePresence>
        {open !== null && (
          <motion.div layoutId={`thumb-${open}`} role="dialog" aria-modal="true" aria-label={villas[open].name} className="fixed inset-0 z-[110] overflow-hidden bg-ink" transition={{ type: "spring", stiffness: 200, damping: 30 }}>
            <Image src={images[villas[open].image].src} alt={images[villas[open].image].alt} fill sizes="100vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(19,47,75,.9)] to-transparent" />
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }} className="on-dark absolute inset-x-5 bottom-10 tablet:inset-x-20 text-cream">
              <p className="eyebrow text-brass">{villas[open].view}</p>
              <h3 className="font-display mt-3 text-[44px] tablet:text-[72px] leading-[1.05]">{villas[open].name}</h3>
              <p className="mt-3 text-[17px] text-sky-100">{villaSpecLong(villas[open].bhk)}</p>
              <p className="mt-6 max-w-[480px] text-[15px] text-sky-100/80">Villa page placeholder: floor plans, gallery and availability go here.</p>
            </motion.div>
            <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-cream text-ink"><CloseIcon /></button>
            <p className="absolute right-5 bottom-3 text-[11px] text-cream/70">Artist’s impression</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ── D5 / Closing ──────────────────────────────────────────── */
function Closing() {
  const visit = useVisit();
  return (
    <section id="visit" className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f3eee4 0%, #c6e0f0 100%)" }}>
      <ClosingClouds />
      <div id="location" className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-5 pt-20 pb-[38vw] tablet:pb-[24vw] desktop:pt-28 desktop:pb-[14vw] text-center">
        <OutlineWord text="BOOK A VISIT" on="scroll" scrub className="w-full" width={1800} />
        <Reveal scale={0.92} y={0}><Button onClick={visit}>Book a private visit</Button></Reveal>
        <p className="text-[14px] text-monolith-navy/80">Santala Devi Road, Dehradun · RERA No. [ ] · Images are artist’s impressions</p>
      </div>
    </section>
  );
}

export default function MonolithPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CloudSeam />
        <TwoViews />
        <Sukham />
        <Residences />
        <Closing />
      </main>
    </>
  );
}
