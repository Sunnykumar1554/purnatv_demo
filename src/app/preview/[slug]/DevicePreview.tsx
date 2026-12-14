"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { designs, figmaUrl, type DesignSlug } from "@/lib/content";

const sizes = { desktop: { w: 1440, h: 900 }, tablet: { w: 834, h: 1112 }, mobile: { w: 390, h: 844 } } as const;
type Device = keyof typeof sizes;

/** Renders a design in an iframe inside a device bezel, scaled to fit the window. */
export default function DevicePreview({ slug }: { slug: DesignSlug }) {
  const params = useSearchParams();
  const router = useRouter();
  const device = (params.get("device") as Device) in sizes ? (params.get("device") as Device) : "desktop";
  const { w, h } = sizes[device];
  const area = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [nonce, setNonce] = useState(0);
  const d = designs.find((x) => x.slug === slug)!;
  const bezel = device === "desktop" ? 14 : device === "tablet" ? 22 : 14;
  const radius = device === "desktop" ? 18 : device === "tablet" ? 36 : 48;

  useEffect(() => {
    const fit = () => {
      const r = area.current!.getBoundingClientRect();
      setScale(Math.min(1, (r.width - 48) / (w + bezel * 2), (r.height - 48) / (h + bezel * 2)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(area.current!);
    return () => ro.disconnect();
  }, [w, h, bezel]);

  return (
    <div className="flex h-[100svh] flex-col bg-[#1b2530] text-cream">
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-3">
        <Link href="/" className="min-h-11 inline-flex items-center rounded-full px-3 text-[14px] font-semibold hover:bg-white/10">← All designs</Link>
        <p className="text-[15px] font-bold">0{d.n} · {d.name}</p>
        <div role="tablist" aria-label="Device" className="ml-auto flex rounded-full bg-white/10 p-1">
          {(Object.keys(sizes) as Device[]).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === device}
              onClick={() => router.replace(`/preview/${slug}?device=${k}`)}
              className={`min-h-10 rounded-full px-4 text-[14px] font-semibold capitalize transition-colors ${k === device ? "bg-cream text-ink" : "text-cream/80 hover:text-cream"}`}
            >
              {k} <span className="opacity-60">{sizes[k].w}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setNonce((n) => n + 1)} className="min-h-11 rounded-full border border-white/25 px-4 text-[14px] font-semibold hover:bg-white/10">Replay animations</button>
        <Link href={`/${slug}`} className="min-h-11 inline-flex items-center rounded-full px-3 text-[14px] font-semibold hover:bg-white/10">Open full page ↗</Link>
        <a href={figmaUrl(d.figma[device])} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center rounded-full px-3 text-[14px] font-semibold text-brass hover:bg-white/10">Figma frame ↗</a>
      </div>
      <div ref={area} className="relative flex-1 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 bg-[#0c1117] shadow-[0_40px_80px_rgba(0,0,0,.5)]"
          style={{ width: w + bezel * 2, height: h + bezel * 2, padding: bezel, borderRadius: radius, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <iframe
            key={`${device}-${nonce}`}
            title={`${d.name} on ${device}`}
            src={`/${slug}`}
            width={w}
            height={h}
            className="block bg-white"
            style={{ borderRadius: Math.max(0, radius - bezel) }}
          />
        </div>
      </div>
    </div>
  );
}
