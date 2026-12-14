"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images } from "@/lib/images";
import { villas, villaSpec, places } from "@/lib/content";
import { forma } from "@/lib/motion.config";
import { Reveal, SplitLines, Hairline } from "@/components/motion/Reveal";
import ClipImage from "@/components/motion/ClipImage";
import CountUp from "@/components/motion/CountUp";
import { useTilt } from "@/components/motion/useTilt";
import { BevelPill } from "@/components/ui/Buttons";
import { ArrowUpRight } from "@/components/ui/icons";
import { useVisit } from "@/components/ui/VisitDialog";

/** D1 / Section label: numbered chip */
function Label({ children }: { children: string }) {
  return (
    <Reveal y={12} className="inline-flex rounded-full border border-ink/30 px-4 py-[9px] text-[13px] font-semibold leading-none tracking-[0.06em] text-ink">
      {children}
    </Reveal>
  );
}

/* ── 01 Statement ──────────────────────────────────────────── */
const lead = "Purnatv is a small collection of private villas on the Shivalik slopes of Dehradun";
const muted = ", where the foothills fold down to the Nun river, and lifetime wellness at Sukham comes with every home.";
const stats = [
  { value: "2 views", label: "Mountains and river from one home" },
  { value: "Lifetime", label: "Sukham premium wellness membership" },
  { value: "~15 km", label: "From Dehradun city" },
  { value: "[N]", label: "Private villas only" },
];

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const words = ref.current!.querySelectorAll<HTMLElement>(".fw");
    if (prefersReducedMotion()) return;
    // R5 FERRO: muted words fill to ink one by one as you scroll.
    gsap.fromTo(words, { color: "rgba(82,89,96,.35)" }, {
      color: "#111921", ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: ref.current, start: forma.statementFill.start, end: forma.statementFill.end, scrub: true },
    });
  });
  return (
    <section
      id="estate"
      className="relative z-10 -mt-px rounded-t-[24px] bg-cream shadow-[0_-24px_48px_-24px_rgba(17,45,72,.25)] tablet:shadow-[0_-30px_60px_-20px_rgba(17,45,72,.3)]"
    >
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pt-[88px] tablet:pt-[110px] desktop:pt-[150px] pb-20 desktop:pb-[120px]">
        <Label>01 — THE ESTATE</Label>
        <p ref={ref} className="mt-7 desktop:mt-10 max-w-[1180px] text-[28px] tablet:text-[36px] desktop:text-[50px] font-medium leading-[1.22] tracking-[-0.01em] text-ink">
          {lead}
          {muted.split(/(\s+)/).map((w, i) =>
            /\s+/.test(w) ? w : <span key={i} className="fw text-[rgba(82,89,96,.8)]">{w}</span>,
          )}
        </p>
        <div className="mt-10 desktop:mt-10">
          <Hairline />
          <dl className="grid grid-cols-2 desktop:grid-cols-4 gap-x-4 gap-y-7 pt-7 desktop:pt-10">
            {stats.map((s, i) => (
              <div key={s.label} className="flex flex-col gap-2 desktop:gap-[10px]">
                <dt className="sr-only">{s.label}</dt>
                <dd className="order-first text-[36px] tablet:text-[44px] desktop:text-[52px] font-bold leading-none tracking-[-0.02em] text-ink">
                  <CountUp value={s.value} delay={0.8 + i * 0.08} />
                </dd>
                <dd aria-hidden className="max-w-[240px] text-[14px] desktop:text-[16px] leading-[1.4] text-graphite">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── Two views ─────────────────────────────────────────────── */
function ViewPhoto({ image, tag, caption, delay }: { image: "mountainSide" | "riverSide"; tag: string; caption: string; delay: number }) {
  return (
    <figure className="relative">
      <ClipImage image={image} radius={28} parallax={8} delay={delay} className="aspect-[4/5] max-h-[max(420px,calc(100svh-120px))] tablet:aspect-auto tablet:h-[clamp(440px,calc(100svh-150px),720px)]" sizes="(min-width:600px) 50vw, 100vw">
        <span className="absolute left-4 top-4 desktop:left-6 desktop:top-6 rounded-full bg-cream px-[18px] py-[10px] text-[15px] font-semibold leading-none text-ink">{tag}</span>
        <Reveal
          as="figcaption"
          delay={delay + 0.5}
          y={16}
          className="absolute bottom-4 left-4 right-4 desktop:bottom-6 desktop:left-6 desktop:right-auto max-w-[348px] rounded-[20px] bg-white/80 px-6 py-5 text-[16px] desktop:text-[17px] font-medium leading-[1.4] text-ink backdrop-blur-[10px]"
        >
          {caption}
        </Reveal>
      </ClipImage>
    </figure>
  );
}

export function TwoViews() {
  return (
    <section className="bg-cream" aria-labelledby="views-h">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 pb-20 desktop:pb-[120px]">
        <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between desktop:px-10">
          <SplitLines as="h2" id="views-h" className="text-[44px] tablet:text-[56px] desktop:text-[72px] font-bold leading-none tracking-[-0.03em] text-ink">
            Two views.<br />One horizon.
          </SplitLines>
          <Reveal as="p" className="max-w-[380px] text-[16px] desktop:text-[18px] leading-[1.5] text-graphite">
            Every villa is turned to the ridges, the river, or both, so the landscape changes with every hour.
          </Reveal>
        </div>
        <div className="mt-8 desktop:mt-10 grid gap-4 tablet:grid-cols-2">
          <ViewPhoto image="mountainSide" tag="Mountain side" caption="Shivalik ridges, blue at dawn and gold at dusk." delay={0} />
          <ViewPhoto image="riverSide" tag="River side" caption="The Nun river flows all year through the valley." delay={0.12} />
        </div>
      </div>
    </section>
  );
}

/* ── 02 Residences ─────────────────────────────────────────── */
/** D1 / 3D orb arrow */
function Orb() {
  return (
    <span
      aria-hidden
      className="orb grid size-14 shrink-0 place-items-center rounded-full shadow-[inset_0_-3px_6px_rgba(17,45,72,.25),0_2px_2px_rgba(17,45,72,.1),0_10px_9px_rgba(17,45,72,.35)] transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)]"
      style={{ background: "radial-gradient(circle at 65% 75%, #475466 0%, #2c3744 37.5%, #1f2832 56%, #111921 75%)" }}
    >
      <ArrowUpRight color="var(--cream)" />
    </span>
  );
}

function VillaCard({ v }: { v: (typeof villas)[number] }) {
  const tilt = useTilt<HTMLDivElement>({ maxX: forma.cardTilt.maxX, maxY: forma.cardTilt.maxY });
  const im = images[v.image];
  return (
    <a href="#visit" className="group flex flex-col gap-5 outline-offset-8" onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}>
      <div className="[perspective:1100px]">
        <div
          ref={tilt.ref}
          className="vc-img relative aspect-[4/5] max-h-[max(300px,calc(100svh-290px))] overflow-hidden rounded-[24px] shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover:shadow-xl"
        >
          <Image src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 30vw, (min-width:600px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          <span className="absolute left-5 top-5 rounded-full bg-cream px-[14px] py-2 text-[13px] font-semibold leading-none text-ink">{v.status}</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-sky-deep">{v.view}</span>
          <span className="text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-ink">{v.name}</span>
        </div>
        <span className="[&_.orb]:group-hover:rotate-45 [&_.orb]:group-hover:scale-[1.06]"><Orb /></span>
      </div>
      <p className="text-[15px] leading-[1.4] text-graphite">{villaSpec(v.bhk)}</p>
    </a>
  );
}

export function Residences() {
  return (
    <section id="villas" className="bg-cream" aria-labelledby="res-h">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pb-24 desktop:pb-[140px]">
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex flex-col items-start gap-6">
            <Label>02 — THE RESIDENCES</Label>
            <SplitLines as="h2" id="res-h" className="text-[44px] tablet:text-[56px] desktop:text-[72px] font-bold leading-none tracking-[-0.03em] text-ink">
              Choose your view.
            </SplitLines>
          </div>
          <Reveal><BevelPill variant="outline" href="#visit">Request floor plans</BevelPill></Reveal>
        </div>
        <Reveal stagger={0.09} y={40} className="mt-10 desktop:mt-12 grid gap-10 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-6 tablet:[&>*:last-child:nth-child(odd)]:col-span-2 tablet:[&>*:last-child:nth-child(odd)_.vc-img]:aspect-[16/9] desktop:[&>*:last-child:nth-child(odd)]:col-span-1 desktop:[&>*:last-child:nth-child(odd)_.vc-img]:aspect-[4/5]">
          {villas.map((v) => <VillaCard key={v.name} v={v} />)}
        </Reveal>
      </div>
    </section>
  );
}

/* ── 03 Sukham ─────────────────────────────────────────────── */
export function Sukham() {
  return (
    <section id="wellness" className="bg-cream" aria-labelledby="suk-h">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-10 pb-24 desktop:pb-[140px]">
        <div className="relative">
          <ClipImage image="yogaPavilion" radius={32} parallax={6} from="center" className="h-[420px] tablet:h-[clamp(560px,calc(100svh-120px),640px)] desktop:h-[clamp(540px,calc(100svh-120px),760px)]" sizes="100vw" />
          <div className="relative -mt-24 mx-3 tablet:mx-0 tablet:absolute tablet:inset-y-0 tablet:left-10 desktop:left-12 tablet:flex tablet:items-center pointer-events-none">
          <Reveal
            y={60}
            delay={0.25}
            className="pointer-events-auto flex flex-col items-start gap-[22px] rounded-[24px] bg-cream p-7 tablet:p-10 tablet:w-[500px] shadow-lg tablet:shadow-none"
          >
            <span className="inline-flex rounded-full border border-ink/30 px-4 py-[9px] text-[13px] font-semibold leading-none tracking-[0.06em]">03 — SUKHAM MEMBERSHIP</span>
            <h2 id="suk-h" className="text-[34px] desktop:text-[clamp(34px,5.4svh,44px)] font-bold leading-[1.06] tracking-[-0.02em] text-ink">Lifetime wellness, written into your deed.</h2>
            <p className="text-[16px] desktop:text-[17px] leading-[1.5] text-graphite">
              Every Purnatv home comes with lifetime premium membership of Sukham Health Care &amp; Wellness Center.
            </p>
            <BevelPill href="#visit">Explore your privileges</BevelPill>
          </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 04 Around you ─────────────────────────────────────────── */
export function Location() {
  return (
    <section id="location" className="bg-cream" aria-labelledby="loc-h">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 tablet:px-10 desktop:px-20 pb-24 desktop:pb-[140px] desktop:grid-cols-[460px_1fr] desktop:gap-20">
        <div className="flex flex-col items-start gap-6">
          <Label>04 — AROUND YOU</Label>
          <SplitLines as="h2" id="loc-h" className="text-[44px] tablet:text-[56px] desktop:text-[64px] font-bold leading-none tracking-[-0.03em] text-ink">
            Sacred hills.<br />A living river.
          </SplitLines>
          <Reveal><BevelPill variant="outline" href="https://maps.google.com/?q=Santala+Devi+Road+Dehradun" target="_blank" rel="noreferrer">Get directions</BevelPill></Reveal>
        </div>
        <ul>
          {places.map((p, i) => (
            <li key={p.name} className="group">
              {i > 0 && <Hairline delay={0.05 * i} />}
              <Reveal delay={0.2 + 0.05 * i} y={16} className="flex items-center justify-between gap-6 py-[25px] transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-x-2">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[22px] desktop:text-[26px] font-bold leading-none tracking-[-0.01em] text-ink">{p.name}</span>
                  <span className="text-[15px] leading-[1.4] text-graphite">{p.note}</span>
                </div>
                <span className="shrink-0 text-right text-[15px] font-semibold text-sky-deep transition-colors duration-300 group-hover:text-ink">{p.distance}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Visit call to action ──────────────────────────────────── */
export function Visit() {
  const visit = useVisit();
  return (
    <section id="visit" className="bg-cream" aria-labelledby="visit-h">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 pb-24 desktop:pb-[120px] text-center">
        <SplitLines as="h2" id="visit-h" className="max-w-[760px] text-[48px] tablet:text-[64px] desktop:text-[86px] font-bold leading-none tracking-[-0.03em] text-ink">
          Walk the land before you decide.
        </SplitLines>
        <Reveal stagger={0.08} scale={0.96} y={0} className="mt-8 flex flex-wrap justify-center gap-3">
          <BevelPill onClick={visit}>Book a private visit</BevelPill>
          <BevelPill variant="outline" href="tel:+91">Call +91 [XXXXX XXXXX]</BevelPill>
        </Reveal>
      </div>
    </section>
  );
}

/* ── D1 / Footer ───────────────────────────────────────────── */
export function Footer() {
  const word = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(word.current, { yPercent: 40 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: word.current!.parentElement, start: "top bottom", end: "bottom bottom", scrub: true },
    });
  });
  const links = [["Estate", "#estate"], ["Villas", "#villas"], ["Wellness", "#wellness"], ["Location", "#location"], ["Contact", "#visit"]];
  return (
    <footer className="on-dark overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pt-14">
        <div className="flex flex-col gap-6 desktop:flex-row desktop:items-start desktop:justify-between">
          <p className="text-[15px] leading-[1.4]">Sukham Wellness Village, Santala Devi Road, near Kamakhya Mandir, Dehradun 248003</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] font-semibold">
            {links.map(([l, h]) => <a key={l} href={h} className="min-h-11 inline-flex items-center hover:text-brass transition-colors">{l}</a>)}
          </nav>
        </div>
        <p className="mt-1 text-[13px] leading-[1.4] opacity-60">© 2026 Purnatv · RERA No. [ ] · Images are artist’s impressions</p>
      </div>
      <div className="mx-auto max-w-[1440px] overflow-hidden pt-10 desktop:pt-[90px]">
        <p ref={word} aria-hidden className="translate-y-[12%] whitespace-nowrap text-center font-bold leading-[0.82] tracking-[-0.02em] text-[20vw] desktop:text-[min(20vw,288px)]">
          PURNATV
        </p>
      </div>
    </footer>
  );
}
