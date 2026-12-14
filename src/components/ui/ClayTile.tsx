"use client";
import { images } from "@/lib/images";

const pos = { mountain: "0%", river: "50%", lotus: "100%" } as const;

/**
 * D4 clay tile: the clay icon sheet (8:88, three icons side by side) cropped per icon,
 * on a cream radial tile with inner highlight/shade and a cast shadow.
 * Tilted back 10° at rest (with a gentle idle 10° ↔ 6°); straightens and lifts 6 px on hover.
 */
export default function ClayTile({ icon = "mountain", size = 170, idle = true, className = "" }: { icon?: keyof typeof pos; size?: number; idle?: boolean; className?: string }) {
  return (
    <div className={`group/clay [perspective:600px] ${className}`} style={{ width: size, height: size }}>
      <div
        className="relative h-full w-full transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover/clay:!animate-none group-hover/clay:[transform:rotateX(0deg)_translateY(-6px)] group-hover:!animate-none group-hover:[transform:rotateX(0deg)_translateY(-6px)]"
        style={{
          borderRadius: size * 0.2,
          transform: "rotateX(10deg)",
          animation: idle ? "clay-idle 3s ease-in-out infinite alternate" : undefined,
          boxShadow: "0 18px 28px -10px rgba(17,45,72,.22), inset 0 2px 3px rgba(255,255,255,.9), inset 0 -4px 10px rgba(127,92,36,.12)",
          background: "radial-gradient(120% 120% at 30% 20%, #fffaf0 0%, #f6efe2 55%, #ece3d2 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden"
          style={{
            borderRadius: size * 0.2,
            backgroundImage: `url(${images.clayIcons.src})`,
            backgroundSize: "300% 100%",
            backgroundPosition: `${pos[icon]} 0`,
          }}
        />
      </div>
    </div>
  );
}
