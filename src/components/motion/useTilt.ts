"use client";
import { useRef, useCallback } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/** Pointer-follow 3D tilt. Returns handlers + ref; writes CSS vars --rx / --ry on the element (deg). */
export function useTilt<T extends HTMLElement>({ maxX = 6, maxY = 8 } = {}) {
  const ref = useRef<T>(null);
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType === "touch" || prefersReducedMotion()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-py * 2 * maxX).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * 2 * maxY).toFixed(2)}deg`);
    },
    [maxX, maxY],
  );
  const onPointerLeave = useCallback(() => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  }, []);
  return { ref, onPointerMove, onPointerLeave };
}
