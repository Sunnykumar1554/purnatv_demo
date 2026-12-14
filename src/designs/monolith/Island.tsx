"use client";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/lib/images";
import { monolith } from "@/lib/motion.config";

const map = { villa: "islandVilla", deck: "islandDeck", yoga: "islandYoga" } as const;

/**
 * A floating island: the Figma render (8:89 / 8:90 / 8:91) cut out to a transparent
 * layer, so it reads as 3D without being a 3D model. Depth comes from three layers:
 * a soft contact shadow below that breathes with the bob, the island with a drop
 * shadow that follows its outline, and a slight tilt toward the pointer (desktop only).
 */
export default function Island({
  variant,
  className = "",
  shadow = "rgba(17,45,72,.28)",
  priority = false,
  delay = 0,
}: {
  variant: keyof typeof map;
  className?: string;
  shadow?: string;
  priority?: boolean;
  delay?: number;
}) {
  const im = images[map[variant]];
  const tilt = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  const bob = `${monolith.bob.dur}s ease-in-out ${-delay}s infinite alternate`;

  return (
    <div className={`relative [perspective:1200px] ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* contact shadow: shrinks and fades as the island rises */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[2%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-[50%] blur-2xl"
        style={{ background: shadow, animation: `island-shadow ${bob}` }}
      />
      <div className="h-full w-full" style={{ animation: `bob ${bob}` }}>
        <div ref={tilt} className="relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] motion-reduce:transition-none">
          <Image
            src={im.src}
            alt={im.alt}
            fill
            priority={priority}
            sizes="(min-width:1024px) 860px, 100vw"
            className="object-contain"
            style={{ filter: `drop-shadow(0 30px 40px ${shadow})` }}
          />
        </div>
      </div>
    </div>
  );
}
