"use client";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { duration } from "@/lib/motion.config";

/** Splits "~15 km" into prefix "~", number 15, suffix " km". Non-numeric values return null. */
function parse(value: string) {
  const m = value.match(/^([^\d\[]*)(\d[\d,.]*)(.*)$/);
  if (!m) return null;
  return { pre: m[1], n: parseFloat(m[2].replace(/,/g, "")), post: m[3], decimals: (m[2].split(".")[1] || "").length };
}

/** Count up once when in view; respects reduced motion. */
export function useCountUp(target: number, opts: { duration?: number; decimals?: number } = {}) {
  const ref = useRef<HTMLElement>(null);
  const [val, setVal] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setVal(0);
    const dur = (opts.duration ?? duration.count) * 1000;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 2); // power2.out
          setVal(target * eased);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, opts.duration]);
  return { ref, value: val.toFixed(opts.decimals ?? 0) };
}

/** Renders a highlight value; counts the number if there is one, else fades it in. */
export default function CountUp({ value, className, delay = 0 }: { value: string; className?: string; delay?: number }) {
  const p = parse(value);
  const { ref, value: n } = useCountUp(p?.n ?? 0, { decimals: p?.decimals });
  const fade = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (p || !fade.current || prefersReducedMotion()) return;
    const el = fade.current;
    el.style.opacity = "0";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      el.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {
        duration: 900, delay: delay * 1000 + 300, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards",
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [p, delay]);
  if (!p) return <span ref={fade} className={className}>{value}</span>;
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className} aria-label={value}>
      <span aria-hidden>{p.pre}{n}{p.post}</span>
    </span>
  );
}
