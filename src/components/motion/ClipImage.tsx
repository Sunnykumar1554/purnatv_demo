"use client";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";
import { duration, ease, reveal } from "@/lib/motion.config";

/**
 * Image clip reveal: inset(12% round r) → inset(0 round r), inner image 1.15 → 1.
 * Optional parallax on the inner image (yPercent ±parallax across the viewport).
 */
export default function ClipImage({
  image,
  className = "",
  radius = 24,
  sizes = "(min-width:1024px) 50vw, 100vw",
  parallax = 0,
  delay = 0,
  priority,
  from = "edges",
  children,
  imgClassName = "",
}: {
  image: ImageKey;
  className?: string;
  radius?: number;
  sizes?: string;
  parallax?: number;
  delay?: number;
  priority?: boolean;
  /** "edges" (12% inset) or "center" (grows from a small centred rect) */
  from?: "edges" | "center";
  children?: ReactNode;
  imgClassName?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const im = images[image];

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const start = from === "center" ? `inset(30% 30% 30% 30% round ${radius}px)` : `inset(12% 12% 12% 12% round ${radius}px)`;
    gsap.fromTo(wrap.current, { clipPath: start }, {
      clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, duration: duration.revealLong + 0.2, ease: ease.out, delay,
      scrollTrigger: { trigger: wrap.current, start: reveal.start, once: true },
    });
    gsap.fromTo(inner.current, { scale: reveal.imageScaleFrom }, {
      scale: 1, duration: duration.revealLong + 0.4, ease: ease.out, delay,
      scrollTrigger: { trigger: wrap.current, start: reveal.start, once: true },
    });
    if (parallax) {
      gsap.fromTo(inner.current!.firstElementChild, { yPercent: -parallax }, {
        yPercent: parallax, ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`} style={{ borderRadius: radius }}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        <div className="absolute" style={{ inset: parallax ? `-${parallax + 2}% 0` : 0 }}>
          <Image src={im.src} alt={im.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
        </div>
      </div>
      {children}
    </div>
  );
}
