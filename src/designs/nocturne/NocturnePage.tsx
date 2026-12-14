"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images } from "@/lib/images";
import { nocturne } from "@/lib/motion.config";
import { site } from "@/lib/content";
import { Reveal, SplitLines, Hairline } from "@/components/motion/Reveal";
import { useTilt } from "@/components/motion/useTilt";
import { GlowButton, Button } from "@/components/ui/Buttons";
import { HeaderShell, MobileMenu, sectionLinks } from "@/components/ui/header";
import { useVisit } from "@/components/ui/VisitDialog";
import Ring from "./Ring";

/* ── D3 / Header ───────────────────────────────────────────── */
function Header() {
  const visit = useVisit();
  return (
    <HeaderShell solidClass="bg-[rgba(11,30,49,.72)] backdrop-blur-[18px] shadow-[0_1px_0_rgba(199,162,91,.25)]" className="on-dark">
      <div className="nh mx-auto flex h-[72px] desktop:h-[88px] max-w-[1440px] items-center gap-10 px-5 tablet:px-10 desktop:px-20 text-cream">
        <a href="#top" className="font-display text-[20px] desktop:text-[24px] leading-[1.25] tracking-[0.24em]">PURNATV</a>
        <span className="flex-1" />
        <nav aria-label="Main" className="hidden desktop:flex gap-8 text-[15px] font-semibold tracking-[0.02em]">
          {sectionLinks.map((l) => (
            <a key={l.label} href={l.href} className="relative py-3 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform hover:after:scale-x-100">{l.label}</a>
          ))}
        </nav>
        <button type="button" onClick={visit} className="hidden tablet:inline-flex min-h-11 items-center rounded-full border-[1.2px] border-cream px-[22px] text-[15px] font-semibold transition-colors hover:bg-cream hover:text-ink">
          Book a visit
        </button>
        <div className="desktop:hidden">
          <MobileMenu
            links={sectionLinks}
            tone="dark"
            sheetClass="on-dark bg-nocturne-deep text-cream"
            wordmark={<span className="font-display text-[20px] tracking-[0.24em]">PURNATV</span>}
            cta={<GlowButton onClick={visit}>Book a private visit</GlowButton>}
          />
        </div>
      </div>
    </HeaderShell>
  );
}

/* ── Hero: night CGI ───────────────────────────────────────── */
function Hero() {
  const root = useRef<HTMLElement>(null);
  const visit = useVisit();
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      const n = nocturne.heroIntro;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      // Lights come on: brightness .4 → 1, scale 1.1 → 1 over 1.6 s
      tl.fromTo(q(".nh-img"), { filter: `brightness(${n.brightnessFrom})`, scale: n.scaleFrom }, { filter: "brightness(1)", scale: 1, duration: n.dur, ease: "power2.out" }, 0)
        .fromTo(q(".nh-glow"), { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.6)
        .fromTo(q(".nh-eyebrow"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 0.9)
        .fromTo(q(".nh-title .w"), { opacity: 0, y: 20, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, stagger: 0.04 }, 1.0)
        .fromTo(q(".nh-sub"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 1.35)
        .fromTo(q(".nh-cta"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.5);
      gsap.fromTo(".on-dark .nh", { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.6, delay: 1.2 });

      // Scroll: the hero stays fixed while the next section slides over it; it dims to 40%.
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=100%", pin: true, pinSpacing: false, scrub: true } })
        .to(q(".nh-dim"), { opacity: 0.6, ease: "none" }, 0);
    },
    { scope: root },
  );
  const words = site.headline.split(" ");
  return (
    <section ref={root} id="top" className="relative z-0 h-[100svh] min-h-[720px] desktop:min-h-[760px] overflow-hidden bg-sky-night text-cream">
      <div className="absolute inset-0 [animation:kenburns_12s_ease-in-out_infinite_alternate]">
        <div className="nh-img absolute inset-0">
          <Image src={images.villaNight.src} alt={images.villaNight.alt} fill priority sizes="100vw" className="object-cover object-[62%_50%]" />
        </div>
      </div>
      {/* window glow: soft radial overlay pulsing .85 ↔ 1, 4 s */}
      <div className="nh-glow pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 mix-blend-screen [animation:window-glow_4s_ease-in-out_infinite_alternate]"
          style={{ background: "radial-gradient(28% 22% at 82% 60%, rgba(255,190,110,.22), transparent 70%), radial-gradient(18% 14% at 60% 62%, rgba(255,190,110,.14), transparent 70%)" }}
        />
      </div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(17,45,72,.7) 0%, rgba(17,45,72,.1) 45%, rgba(17,45,72,.15) 80%, #0b1e31 100%)" }} />
      <div className="nh-dim pointer-events-none absolute inset-0 bg-black opacity-0" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-[22px] px-5 pt-[120px] tablet:pt-[150px] text-center">
        <p className="nh-eyebrow eyebrow text-brass">{site.eyebrow}</p>
        <h1 className="nh-title font-display max-w-[1000px] text-[40px] tablet:text-[60px] desktop:text-[80px] leading-[1.08] tracking-[-0.01em]">
          {words.map((w, i) => <span key={i} className="w inline-block">{w}{i < words.length - 1 ? " " : ""}</span>)}
        </h1>
        <p className="nh-sub max-w-[620px] text-[17px] tablet:text-[20px] leading-[1.6] text-sky-100">
          Private luxury villas on the Shivalik slopes, with lifetime premium membership of Sukham Health Care &amp; Wellness Center.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-1.5">
          <span className="nh-cta"><GlowButton onClick={visit}>Book a private visit</GlowButton></span>
          <span className="nh-cta"><Button variant="outline-light" arrow={false} href="#inside">Watch the 3D film</Button></span>
        </div>
      </div>
      <p className="absolute bottom-4 right-5 tablet:right-10 text-[12px] text-cream/80">Artist’s impression · CGI</p>
    </section>
  );
}

/* ── Inside: parallax glass ────────────────────────────────── */
const glass = [
  { t: "Walls of glass", s: "The ridges become your art", left: "53%", top: "15%" },
  { t: "Teak and stone", s: "Warm, natural, lasting", left: "58%", top: "46%" },
  { t: "Decks to the valley", s: "Mornings with the mist", left: "48%", top: "75%" },
];
function Inside() {
  const root = useRef<HTMLElement>(null);
  const tilt = useTilt<HTMLDivElement>({ maxX: 6, maxY: 6 });
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      q(".ng").forEach((el, i) => {
        // Enter with a backdrop-blur ramp 0 → 20 px and opacity
        gsap.fromTo(el, { opacity: 0, backdropFilter: "blur(0px)", WebkitBackdropFilter: "blur(0px)" }, {
          opacity: 1, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", duration: 0.9, delay: 0.15 * i, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        });
        // Different scroll speeds → parallax depth
        gsap.fromTo(el, { y: 0 }, {
          y: nocturne.glassScrollY[i], ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="inside" className="on-dark relative z-10 bg-sky-night text-cream">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 tablet:px-10 desktop:px-20 py-24 desktop:py-32 desktop:grid-cols-[620px_1fr] desktop:gap-24">
        <div onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} className="[perspective:1200px]">
          <div
            ref={tilt.ref}
            className="relative mx-auto aspect-[620/720] w-full max-w-[620px] transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
          >
            <div className="absolute left-[6.5%] top-[5.5%] h-[89%] w-[77%] overflow-hidden rounded-2xl [transform:rotateY(14deg)]">
              <Image src={images.livingDusk.src} alt={images.livingDusk.alt} fill sizes="(min-width:1024px) 480px, 80vw" className="object-cover" />
            </div>
            {glass.map((g, i) => (
              <div key={g.t} className="absolute [transform-style:preserve-3d]" style={{ left: g.left, top: g.top, transform: `translateZ(${nocturne.glassZ[i]}px) rotateY(14deg)` }}>
                <div className="ng flex flex-col gap-1.5 whitespace-nowrap rounded-xl border border-white/35 bg-white/15 px-4 py-3 tablet:px-[22px] tablet:py-[18px] backdrop-blur-[10px]">
                  <span className="font-display text-[16px] tablet:text-[19px] leading-[1.25]">{g.t}</span>
                  <span className="text-[13px] tablet:text-[14px] leading-[1.5] text-sky-100">{g.s}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex max-w-[520px] flex-col items-start gap-6">
          <Reveal as="p" className="eyebrow text-brass">Inside</Reveal>
          <SplitLines as="h2" variant="blur" className="font-display text-[34px] tablet:text-[48px] leading-[1.16]">A home that frames the hills.</SplitLines>
          <Reveal as="p" className="text-[17px] tablet:text-[20px] leading-[1.6] text-sky-100">
            Each villa is placed to frame the hills, the river, or both. Generous decks, private gardens and walls of glass bring the landscape inside.
          </Reveal>
          <Reveal><GlowButton href="#visit">Request floor plans</GlowButton></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Sukham: spa CGI ───────────────────────────────────────── */
function Spa() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) return;
      gsap.fromTo(q(".ns-img"), { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
      tl.fromTo(q(".ns-panel"), { x: 80, opacity: 0, filter: "blur(20px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out" })
        .fromTo(q(".ns-panel > *"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 0.4);
    },
    { scope: root },
  );
  return (
    <section ref={root} id="wellness" className="on-dark relative z-10 overflow-hidden bg-sky-night text-cream">
      <div className="relative min-h-[717px] tablet:min-h-[820px] desktop:min-h-[780px]">
        <div className="ns-img absolute inset-0">
          <Image src={images.spa.src} alt={images.spa.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b desktop:bg-gradient-to-r from-[rgba(17,45,72,0)] from-35% to-[rgba(17,45,72,.75)]" />
        <div className="relative mx-auto flex max-w-[1440px] min-h-[inherit] items-end desktop:items-center desktop:justify-end px-5 tablet:px-10 desktop:px-20 py-10">
          <div className="ns-panel flex w-full max-w-[560px] flex-col items-start gap-[22px] rounded-2xl border border-white/25 bg-[rgba(17,45,72,.55)] p-7 tablet:p-12 backdrop-blur-[14px]">
            <p className="eyebrow text-brass">Sukham membership</p>
            <h2 className="font-display text-[34px] tablet:text-[48px] leading-[1.16]">Lifetime wellness, written into your deed.</h2>
            <p className="text-[16px] tablet:text-[17px] leading-[1.65] text-sky-100">
              Every Purnatv home comes with lifetime premium membership of Sukham Health Care &amp; Wellness Center.
            </p>
            <GlowButton href="#visit">Explore your privileges</GlowButton>
          </div>
        </div>
        <p className="absolute bottom-3 left-5 tablet:left-10 desktop:left-20 text-[12px] leading-[1.5] text-cream/90">Artist’s impression · CGI</p>
      </div>
    </section>
  );
}

/* ── Visit + D3 / Footer ───────────────────────────────────── */
function Visit() {
  const visit = useVisit();
  return (
    <section id="visit" className="on-dark relative z-10 bg-nocturne-deep text-cream">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-5 py-24 desktop:pt-[120px] desktop:pb-[120px] text-center">
        <SplitLines as="h2" className="font-display max-w-[900px] text-[34px] tablet:text-[48px] leading-[1.16]">Walk the land before you decide.</SplitLines>
        <Reveal as="p" className="text-[17px] tablet:text-[20px] leading-[1.6] text-sky-100">Private, guided visits on a day that suits you.</Reveal>
        <Reveal scale={0.96} y={0}><GlowButton onClick={visit}>Book a private visit</GlowButton></Reveal>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="on-dark relative z-10 bg-nocturne-deep">
      <Hairline color="rgba(199,162,91,.35)" />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 tablet:px-10 desktop:px-20 py-10 tablet:flex-row tablet:items-center tablet:justify-between">
        <p className="font-display text-[24px] tablet:text-[26px] leading-[1.25] tracking-[0.22em] text-brass">PURNATV</p>
        <p className="text-[14px] leading-[1.5] text-sky-100">Santala Devi Road, Dehradun · RERA No. [ ] · Images are artist’s impressions</p>
      </div>
    </footer>
  );
}

export default function NocturnePage() {
  return (
    <>
      <Header />
      <main className="bg-nocturne-deep">
        <Hero />
        <div className="relative z-10">
          <Ring />
          <Inside />
          <Spa />
          <Visit />
          <Footer />
        </div>
      </main>
    </>
  );
}
