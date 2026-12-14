"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";
import { resort } from "@/lib/motion.config";
import { site, villas, villaSpecLong } from "@/lib/content";
import { Reveal, SplitLines } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Buttons";
import { ArrowRight, CloseIcon } from "@/components/ui/icons";
import ClayTile from "@/components/ui/ClayTile";
import { HeaderShell, MobileMenu, sectionLinks } from "@/components/ui/header";
import { useVisit } from "@/components/ui/VisitDialog";
import BookingBar from "./BookingBar";

/* ── D4 / Header: links either side of a centred wordmark ─── */
function Header() {
  const visit = useVisit();
  const link = "relative py-3 text-[15px] font-semibold tracking-[0.02em] text-ink hover:text-sky-deep transition-colors";
  return (
    <HeaderShell solidClass="bg-cream/85 backdrop-blur-[18px] shadow-sm">
      <div className="mx-auto flex h-[72px] desktop:h-24 max-w-[1440px] items-center gap-10 px-5 tablet:px-10 desktop:px-[72px]">
        <nav aria-label="Main" className="hidden desktop:flex gap-8">
          <a href="#estate" className={link}>Estate</a>
          <a href="#villas" className={link}>Villas</a>
          <a href="#wellness" className={link}>Wellness</a>
        </nav>
        <span className="hidden desktop:block flex-1" />
        <a href="#top" className="font-display text-[22px] desktop:text-[28px] leading-[1.25] tracking-[0.26em] text-ink">PURNATV</a>
        <span className="flex-1" />
        <div className="hidden desktop:flex items-center gap-8">
          <a href="#location" className={link}>Location</a>
          <a href="#visit" className={link}>Contact</a>
          <button type="button" onClick={visit} className="min-h-11 rounded-full bg-sky-deep px-[22px] text-[15px] font-semibold text-cream hover:bg-[#1f4c70] transition-colors">Book a visit</button>
        </div>
        <div className="desktop:hidden">
          <MobileMenu
            links={sectionLinks}
            wordmark={<span className="font-display text-[22px] tracking-[0.26em]">PURNATV</span>}
            cta={<Button onClick={visit}>Book a private visit</Button>}
          />
        </div>
      </div>
    </HeaderShell>
  );
}

/* ── Hero card + D4 / Round badge + booking bar ───────────── */
function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(q(".rh-card"), { clipPath: resort.heroClipFrom }, { clipPath: resort.heroClipTo, duration: 1.2 }, 0)
        .fromTo(q(".rh-img"), { scale: 1.12 }, { scale: 1, duration: 1.2 }, 0)
        .fromTo(q(".rh-eyebrow"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 0.45)
        .fromTo(q(".rh-badge"), { rotate: -20, scale: 0.6, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.8)" }, 0.6)
        .fromTo(q(".rb-bar"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)" }, 0.9);
      // R4: hero image rises in
    },
    { scope: root },
  );
  return (
    <section ref={root} id="top" className="relative bg-cream pt-[72px] desktop:pt-24">
      <div className="mx-auto max-w-[1440px] px-3 tablet:px-5 desktop:px-10">
        <div className="rh-card relative h-[620px] tablet:h-[720px] desktop:h-[780px] overflow-hidden rounded-[24px] desktop:rounded-[32px]">
          <div className="rh-img absolute inset-0">
            <Image src={images.resortPool.src} alt={images.resortPool.alt} fill priority sizes="100vw" className="object-cover object-[40%_50%]" />
          </div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(17,45,72,0) 45%, rgba(17,45,72,.8) 100%), linear-gradient(90deg, rgba(17,45,72,.78) 0%, rgba(17,45,72,0) 60%)" }} />
          <div className="absolute bottom-24 left-5 right-5 tablet:left-10 desktop:left-16 desktop:bottom-auto desktop:top-[388px] flex flex-col gap-5 text-cream">
            <p className="rh-eyebrow eyebrow">{site.eyebrow}</p>
            <SplitLines as="h1" on="load" delay={0.5} className="font-display max-w-[760px] text-[38px] tablet:text-[56px] desktop:text-[72px] leading-[1.08] tracking-[-0.01em]">
              {site.headline}
            </SplitLines>
          </div>
          <div className="rh-badge absolute right-4 top-4 tablet:right-10 tablet:top-10 desktop:right-16 desktop:top-16">
            <div className="flex size-[112px] tablet:size-[150px] flex-col items-center justify-center gap-0.5 rounded-full border border-white/50 text-center text-cream shadow-[0_14px_14px_rgba(17,45,72,.35),inset_0_2px_3px_rgba(255,255,255,.35)] backdrop-blur-[9px] [animation:float-y_2.5s_ease-in-out_infinite_alternate]"
              style={{ background: "radial-gradient(circle at 60% 70%, rgba(51,92,133,.85) 0%, rgba(34,68,102,.78) 50%, rgba(17,45,72,.7) 100%)" }}>
              <span className="font-display text-[17px] tablet:text-[22px] leading-[1.3]">Lifetime</span>
              <span className="text-[12px] tablet:text-[14px] leading-[1.3]">Sukham<br />membership</span>
            </div>
          </div>
          <p className="absolute right-5 bottom-[76px] tablet:bottom-16 text-[11px] text-cream/85">Artist’s impression</p>
        </div>
        <BookingBar />
      </div>
    </section>
  );
}

/* ── Three gifts: clay 3D icons ────────────────────────────── */
const gifts = [
  { icon: "mountain" as const, title: "Mountain side", text: "Layer upon layer of Shivalik ridges, blue at dawn and gold at dusk." },
  { icon: "river" as const, title: "River side", text: "The Nun river flows all year through the valley below." },
  { icon: "lotus" as const, title: "Sukham wellness", text: "Lifetime premium membership with every villa." },
];
function Gifts() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      gsap.fromTo(q(".rg-icon"), { y: -20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: "bounce.out", stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="estate" className="bg-cream">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-12 desktop:gap-14 px-5 tablet:px-10 desktop:px-20 pt-28 desktop:pt-[88px] pb-24 desktop:pb-[120px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <Reveal as="p" className="eyebrow text-sky-deep">Purnatv · a life made whole</Reveal>
          <SplitLines as="h2" className="font-display text-[32px] tablet:text-[48px] leading-[1.16] text-ink">Three gifts of the land.</SplitLines>
        </div>
        <Reveal stagger={0.09} y={40} className="grid w-full gap-6 tablet:grid-cols-3 desktop:gap-8">
          {gifts.map((g) => (
            <article key={g.title} className="group flex flex-col items-center gap-4 rounded-[28px] border border-linen bg-white/70 px-7 pt-9 pb-10 text-center shadow-[0_14px_15px_rgba(17,45,72,.16)] transition-shadow duration-300 hover:shadow-xl">
              <div className="rg-icon"><ClayTile icon={g.icon} size={150} /></div>
              <h3 className="text-[22px] desktop:text-[24px] font-bold leading-[1.3] text-ink">{g.title}</h3>
              <p className="max-w-[264px] text-[16px] leading-[1.5] text-graphite">{g.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ── Gallery: 3D fan of prints ─────────────────────────────── */
// NOTE: print photos picked from the exported set; confirm against 12:169 once the frame can be exported.
const prints: ImageKey[] = ["yogaPavilion", "riverSide", "mountainSide", "spa"];
function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const els = q(".rf-print");
      const poses = resort.fan.poses;
      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 600px)", reduce: "(prefers-reduced-motion: reduce)" }, (c) => {
        const scale = c.conditions!.desk ? 1 : 0.55;
        els.forEach((el, i) => gsap.set(el, { x: poses[i].x * scale, rotateY: poses[i].rotateY, rotateZ: poses[i].rotateZ, z: poses[i].z }));
        if (c.conditions!.reduce) return;
        // Prints start stacked at one angle and fan out into their poses (scrub over 60vh)
        gsap.timeline({ scrollTrigger: { trigger: q(".rf-stage")[0], start: "top 85%", end: `+=${resort.fan.scrubVh}%`, scrub: 1 } })
          .from(els, { x: 0, rotateY: resort.fan.stacked.rotateY, rotateZ: 0, z: 0, ease: "none", stagger: 0 });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="wellness" className="overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-5 tablet:px-10 desktop:px-20 py-16 desktop:py-[120px] desktop:grid-cols-[440px_1fr] desktop:gap-10">
        <div className="flex flex-col items-start gap-6">
          <Reveal as="p" className="eyebrow text-sky-deep">Life at Purnatv</Reveal>
          <SplitLines as="h2" className="font-display text-[32px] tablet:text-[48px] leading-[1.16] text-ink">Every day, a retreat.</SplitLines>
          <Reveal as="p" className="text-[17px] desktop:text-[20px] leading-[1.6] text-graphite">
            Morning yoga with a valley view. A walk to the river. A therapy at Sukham. Dinner on the deck under a sky full of stars.
          </Reveal>
          <Reveal><Button variant="outline" href="#visit">Plan your stay</Button></Reveal>
        </div>
        <div className="rf-stage relative h-[380px] tablet:h-[560px] desktop:h-[620px]">
          <div className="absolute inset-0 [perspective:1500px] [perspective-origin:50%_100%]">
            {prints.map((p, i) => (
              <motion.button
                key={p}
                type="button"
                layoutId={`print-${i}`}
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${images[p].alt}`}
                className="rf-print group absolute left-1/2 top-1/2 h-[260px] w-[195px] tablet:h-[440px] tablet:w-[330px] -ml-[97px] -mt-[130px] tablet:-ml-[165px] tablet:-mt-[220px] origin-bottom"
                style={{ zIndex: i }}
              >
                <span className="absolute inset-0 rounded-[20px] bg-white p-2.5 shadow-xl transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:[transform:translateZ(40px)_rotateY(12deg)_rotateZ(var(--unz,0deg))] group-focus-visible:[transform:translateZ(40px)]">
                  <span className="relative block h-full w-full overflow-hidden rounded-[14px]">
                    <Image src={images[p].src} alt="" fill sizes="330px" className="object-cover" />
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[110] grid place-items-center bg-[rgba(17,25,33,.8)] p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div layoutId={`print-${open}`} role="dialog" aria-modal="true" aria-label="Photo" className="relative aspect-[4/5] h-[min(80svh,900px)] max-w-full overflow-hidden rounded-[20px] bg-white p-3">
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <Image src={images[prints[open]].src} alt={images[prints[open]].alt} fill sizes="80vw" className="object-cover" />
              </div>
              <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-cream text-ink"><CloseIcon /></button>
              <p className="absolute bottom-5 left-5 rounded-full bg-cream/90 px-3 py-1 text-[12px] text-ink">Artist’s impression</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ── Residences: D4 / Wide villa card ──────────────────────── */
function WideCard({ v }: { v: (typeof villas)[number] }) {
  return (
    <a href="#visit" className="group block [perspective:1200px]">
      <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:[transform:rotateX(4deg)_translateZ(24px)] group-hover:shadow-xl">
        <div className="relative h-[300px] tablet:h-[340px]">
          <Image src={images[v.image].src} alt={images[v.image].alt} fill sizes="(min-width:600px) 50vw, 100vw" className="object-cover" />
          <span className="absolute left-5 top-5 rounded-full bg-cream px-3.5 py-2 text-[13px] font-semibold leading-none text-ink">{v.status}</span>
        </div>
        <div className="flex items-end justify-between gap-6 p-7">
          <div className="flex flex-col gap-2">
            <span className="eyebrow !text-[12px] text-sky-deep">{v.view}</span>
            <h3 className="font-display text-[26px] leading-[1.2] text-ink">{v.name}</h3>
            <p className="text-[15px] leading-[1.5] text-graphite">{villaSpecLong(v.bhk)}</p>
          </div>
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-[background-color,color,border-color,transform] duration-300 group-hover:translate-x-1 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
            <ArrowRight />
          </span>
        </div>
      </article>
    </a>
  );
}
function Residences() {
  return (
    <section id="villas" className="bg-cream">
      <div className="mx-auto max-w-[1440px] px-5 tablet:px-10 desktop:px-20 pt-16 desktop:pt-[120px] pb-20 desktop:pb-[120px]">
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex flex-col gap-4">
            <Reveal as="p" className="eyebrow text-sky-deep">The residences</Reveal>
            <SplitLines as="h2" className="font-display text-[32px] tablet:text-[48px] leading-[1.16] text-ink">Choose your view.</SplitLines>
          </div>
          <Reveal><Button variant="outline" href="#visit">Request floor plans</Button></Reveal>
        </div>
        <Reveal stagger={0.09} y={40} className="mt-12 grid gap-8 tablet:grid-cols-2 desktop:px-[60px] desktop:gap-10">
          {villas.slice(0, 2).map((v) => <WideCard key={v.name} v={v} />)}
        </Reveal>
      </div>
    </section>
  );
}

/* ── D4 / Closing card ─────────────────────────────────────── */
function Closing() {
  const root = useRef<HTMLDivElement>(null);
  const visit = useVisit();
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(root.current!.querySelector(".rc-bg"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return (
    <section id="visit" className="bg-cream">
      <div className="mx-auto max-w-[1440px] px-3 tablet:px-5 desktop:px-10 pb-10">
        <div ref={root} id="location" className="relative overflow-hidden rounded-[24px] desktop:rounded-[32px]">
          <div className="rc-bg absolute -inset-y-[10%] inset-x-0">
            <Image src={images.villaNight.src} alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(17,45,72,.85)] to-[rgba(17,45,72,.2)]" />
          <div className="relative flex min-h-[300px] desktop:min-h-[316px] flex-col items-start justify-center gap-6 p-8 tablet:p-14 desktop:flex-row desktop:items-center desktop:justify-between desktop:px-16">
            <SplitLines as="h2" className="font-display max-w-[640px] text-[30px] tablet:text-[44px] leading-[1.12] text-cream">Walk the land before you decide.</SplitLines>
            <Reveal scale={0.9} y={0} className="[&_a]:!bg-cream"><Button variant="light" onClick={visit}>Book a private visit</Button></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 tablet:px-10 desktop:px-20 py-6 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className="font-display text-[20px] tracking-[0.26em] text-ink">PURNATV</p>
        <p className="text-[14px] text-graphite">Santala Devi Road, Dehradun · RERA No. [ ] · Images are artist’s impressions</p>
      </div>
    </footer>
  );
}

export default function ResortPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gifts />
        <Gallery />
        <Residences />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
