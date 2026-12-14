"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { lenisOptions } from "@/lib/motion.config";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smooth scroll to a y position or element, through Lenis when it is running. */
export function scrollToTarget(target: number | string | HTMLElement, opts: { immediate?: boolean; duration?: number } = {}) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { immediate: opts.immediate, duration: opts.duration ?? 1.2 });
    return;
  }
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : typeof target === "number" ? null : target;
  const y = typeof target === "number" ? target : (el?.getBoundingClientRect().top ?? 0) + window.scrollY;
  window.scrollTo({ top: y, behavior: opts.immediate || prefersReducedMotion() ? "auto" : "smooth" });
}

/** Lenis (lerp 0.1, wheelMultiplier 1) synced to ScrollTrigger through the GSAP ticker. Off for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ ...lenisOptions });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Replay hook used by the device preview ("Replay animations")
    const onMsg = (e: MessageEvent) => {
      if (e.data === "purnatv:replay") window.location.reload();
    };
    window.addEventListener("message", onMsg);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
      window.removeEventListener("message", onMsg);
    };
  }, []);

  useEffect(() => {
    // Trigger positions are measured on mount; re-measure once web fonts and images have settled
    // so pins, reveals and scrubs start where they should.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    return () => window.removeEventListener("load", refresh);
  }, []);

  useEffect(() => {
    // Replay also works with reduced motion
    const onMsg = (e: MessageEvent) => {
      if (e.data === "purnatv:replay" && prefersReducedMotion()) window.location.reload();
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  return null;
}
