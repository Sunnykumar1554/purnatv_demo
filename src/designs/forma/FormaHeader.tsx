"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { BevelPill } from "@/components/ui/Buttons";
import { HeaderShell, MobileMenu, sectionLinks } from "@/components/ui/header";
import { useVisit } from "@/components/ui/VisitDialog";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { forma } from "@/lib/motion.config";

const pills = ["Home", "The Estate", "Villas", "Wellness", "Contact"];
const pillHref = ["#top", "#estate", "#villas", "#wellness", "#visit"];

/** D1 / Header (30:88): menu pills, centred wordmark, visit pill. Tablet: Menu + Book a visit. Mobile: round menu button. */
export default function FormaHeader() {
  const inner = useRef<HTMLDivElement>(null);
  const visit = useVisit();
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(inner.current!.querySelectorAll(".fh-h"), { y: -12, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: forma.heroIntro.chromeDelay,
    });
  });
  const linkTo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget(href === "#top" ? 0 : href);
  };
  return (
    <HeaderShell solidClass="bg-cream/80 backdrop-blur-[18px] shadow-sm">
      <div ref={inner} className="relative mx-auto flex h-[80px] desktop:h-[100px] max-w-[1440px] items-center justify-between px-5 tablet:px-10">
        <nav aria-label="Main" className="fh-h hidden desktop:flex gap-2">
          {pills.map((p, i) => (
            <a
              key={p}
              href={pillHref[i]}
              onClick={linkTo(pillHref[i])}
              aria-current={i === 0 ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center rounded-full px-5 text-[15px] font-semibold leading-none transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-md ${i === 0 ? "bg-ink text-cream" : "border border-ink/35 bg-white/35 text-ink hover:bg-white/70"}`}
            >
              {p}
            </a>
          ))}
        </nav>
        <a href="#top" onClick={linkTo("#top")} className="fh-h text-[16px] tablet:text-[18px] font-bold tracking-[0.28em] text-ink desktop:absolute desktop:left-1/2 desktop:-translate-x-1/2">
          PURNATV
        </a>
        <div className="fh-h hidden desktop:block">
          <BevelPill variant="outline" size="sm" arrow={false} onClick={visit}>Book a private visit</BevelPill>
        </div>
        <div className="fh-h hidden tablet:flex desktop:hidden gap-3">
          <MobileMenu
            links={sectionLinks}
            buttonClass="inline-flex min-h-[48px] items-center rounded-full border border-ink/45 bg-cream px-[26px] text-[15px] font-semibold text-ink"
            wordmark={<span className="text-[18px] font-bold tracking-[0.28em]">PURNATV</span>}
            cta={<BevelPill onClick={visit}>Book a private visit</BevelPill>}
          />
          <BevelPill arrow={false} onClick={visit}>Book a visit</BevelPill>
        </div>
        <div className="fh-h tablet:hidden">
          <MobileMenu
            links={sectionLinks}
            wordmark={<span className="text-[16px] font-bold tracking-[0.28em]">PURNATV</span>}
            cta={<BevelPill onClick={visit}>Book a private visit</BevelPill>}
          />
        </div>
      </div>
    </HeaderShell>
  );
}
