"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { figmaUrl } from "@/lib/content";

type Props = {
  href: string;
  n: string;
  name: string;
  idea: string;
  refs: string;
  poster: string;
  verified?: string;
  devices?: { slug: string };
  figmaNode: string;
};

/** Hub card: hovering tilts it in 3D (±6°) and plays its loop (a 6 s Ken Burns move on the poster). */
export default function HubCard({ href, n, name, idea, refs, poster, verified, devices, figmaNode }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 26 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 26 });
  return (
    <div className="[perspective:1200px]">
      <motion.article
        ref={ref}
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (e.pointerType === "touch") return;
          const r = ref.current!.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => { setHover(false); mx.set(0); my.set(0); }}
        className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
      >
        <Link href={href} className="relative block aspect-[16/10] overflow-hidden" aria-label={`Open ${name}`}>
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width:1024px) 33vw, (min-width:600px) 50vw, 100vw"
            className="object-cover"
            style={{ animation: hover ? "kenburns 3s ease-in-out infinite alternate" : undefined }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[12px] font-semibold tracking-[0.08em] text-ink">{n}</span>
        </Link>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h2 className="text-[28px] font-bold leading-none tracking-[-0.02em]"><Link href={href} className="hover:text-sky-deep">{name}</Link></h2>
          <p className="text-[16px] leading-[1.5] text-graphite">{idea}</p>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-sky-deep">{refs}</p>
          {verified && <p className="text-[13px] text-graphite/80">Figma match: {verified}</p>}
          <div className="mt-auto flex flex-wrap gap-2 pt-3">
            {devices && (["desktop", "tablet", "mobile"] as const).map((d) => (
              <Link key={d} href={`/preview/${devices.slug}?device=${d}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-4 text-[14px] font-semibold capitalize hover:bg-ink hover:text-cream transition-colors">
                {d}
              </Link>
            ))}
            <a href={figmaUrl(figmaNode)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-semibold text-sky-deep hover:underline underline-offset-4">
              Figma frame ↗
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
