"use client";
import { useRef, type ElementType, type ReactNode, type CSSProperties } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { duration, ease, reveal, stagger as staggers } from "@/lib/motion.config";

type Common = {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  delay?: number;
  /** "scroll" (default) fires at top 80%; "load" plays on mount */
  on?: "scroll" | "load";
  id?: string;
};

/** Default reveal: fade up 32 px at "top 80%", once. With `stagger`, animates direct children. */
export function Reveal({
  as: Tag = "div",
  className,
  style,
  children,
  delay = 0,
  on = "scroll",
  y = reveal.y,
  stagger,
  scale,
  id,
}: Common & { y?: number; stagger?: number; scale?: number }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const targets = stagger ? Array.from(el.children) : [el];
      el.style.opacity = "1";
      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        targets,
        { opacity: 0, y, scale: scale ?? 1 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: duration.reveal, ease: ease.out, delay,
          stagger: stagger ?? 0,
          scrollTrigger: on === "scroll" ? { trigger: el, start: reveal.start, once: true } : undefined,
        },
      );
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className} style={style} data-reveal="" id={id}>
      {children}
    </Tag>
  );
}

/** Line-by-line headline reveal: each line slides up from yPercent 110 inside an overflow-hidden mask. */
export function SplitLines({
  as: Tag = "p",
  className,
  style,
  children,
  delay = 0,
  on = "scroll",
  variant = "slide",
  scrub,
  id,
}: Common & {
  /** "slide" (default) or "blur" (R4 Northbeam: blur 12 → 0, y 20 → 0, words 40 ms) */
  variant?: "slide" | "blur";
  scrub?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      el.style.opacity = "1";
      if (prefersReducedMotion()) return;
      let split: InstanceType<typeof import("gsap/SplitText").SplitText> | undefined;
      let tween: gsap.core.Tween | undefined;
      const build = async () => {
        await document.fonts?.ready;
        const { SplitText } = await import("gsap/SplitText");
        if (!ref.current) return;
        const st = on === "scroll" ? { trigger: el, start: reveal.start, once: !scrub, scrub: scrub ? 1 : false } : undefined;
        if (variant === "blur") {
          split = SplitText.create(el, { type: "words", wordsClass: "inline-block" });
          tween = gsap.fromTo(
            split.words,
            { opacity: 0, y: 20, filter: "blur(12px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: ease.out, stagger: staggers.words, delay, scrollTrigger: st },
          );
        } else {
          split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line", autoSplit: false });
          tween = gsap.fromTo(
            split.lines,
            { yPercent: reveal.lineYPercent },
            { yPercent: 0, duration: duration.reveal, ease: ease.out, stagger: staggers.lines, delay, scrollTrigger: st },
          );
        }
      };
      build();
      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split?.revert();
      };
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className} style={style} data-reveal="" id={id}>
      {children}
    </Tag>
  );
}

/** Draws a 1 px hairline left → right. */
export function Hairline({ className = "", color = "rgba(17,25,33,.15)", delay = 0, on = "scroll" }: { className?: string; color?: string; delay?: number; on?: "scroll" | "load" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(ref.current, { scaleX: 0 }, {
      scaleX: 1, duration: duration.hairline, ease: ease.out, delay, transformOrigin: "0 50%",
      scrollTrigger: on === "scroll" ? { trigger: ref.current, start: "top 90%", once: true } : undefined,
    });
  });
  return <div ref={ref} aria-hidden className={`h-px w-full origin-left ${className}`} style={{ background: color }} />;
}
