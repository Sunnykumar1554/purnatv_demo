"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import Icon3D from "@/components/ui/Icon3D";
import ClayTile from "@/components/ui/ClayTile";
import { Button, BevelPill, GlowButton } from "@/components/ui/Buttons";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import VisitForm from "@/components/ui/VisitForm";
import { VisitProvider } from "@/components/ui/VisitDialog";
import { HotspotPin } from "@/designs/walkthrough/WalkthroughPage";
import { images } from "@/lib/images";
import { figmaUrl } from "@/lib/content";

function Kit({ id, title, node, dark, children }: { id: string; title: string; node: string; dark?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`rounded-[28px] p-6 tablet:p-10 ${dark ? "on-dark bg-nocturne-deep text-cream" : "bg-white"}`}>
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-[26px] font-bold tracking-[-0.01em]">{title}</h2>
        <a href={figmaUrl(node)} target="_blank" rel="noreferrer" className={`text-[14px] font-semibold underline-offset-4 hover:underline ${dark ? "text-brass" : "text-sky-deep"}`}>Figma {node.replace("-", ":")} ↗</a>
      </div>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}
function Row({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div>
      <p className="eyebrow mb-4 opacity-70">{label}</p>
      <div className={`flex flex-wrap items-center gap-6 ${className}`}>{children}</div>
    </div>
  );
}
function Toggle({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/25 px-4 text-[13px] font-semibold">
      <span className={`h-4 w-7 rounded-full p-0.5 transition-colors ${on ? "bg-sky-deep" : "bg-linen"}`}><span className={`block size-3 rounded-full bg-white transition-transform ${on ? "translate-x-3" : ""}`} /></span>
      {label}
    </button>
  );
}

export default function ComponentsPage() {
  const [iconActive, setIconActive] = useState(false);
  const [ring, setRing] = useState(2);
  const [rowHover, setRowHover] = useState(false);
  return (
    <VisitProvider>
      <main className="min-h-screen bg-cream px-4 py-10 tablet:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-8">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Link href="/" className="text-[14px] font-semibold text-sky-deep">← Design directions</Link>
              <h1 className="mt-2 text-[40px] tablet:text-[56px] font-bold leading-none tracking-[-0.03em]">Components — 3D</h1>
              <p className="mt-3 max-w-[640px] text-[17px] text-graphite">Every kit, live. Hover, focus, open and press them; the switches force a state.</p>
            </div>
          </header>

          <Kit id="shared" title="Shared · 3D icons" node="22-74">
            <Row label="3D Icon · Sky / Brass / Light (hover to turn)">
              <Toggle on={iconActive} set={setIconActive} label="Force turned state" />
              {(["sky", "brass", "light"] as const).map((t) => (
                <div key={t} className="flex gap-4 rounded-2xl bg-sky-wash/60 p-4">
                  {(["mountain", "river", "lotus", "home", "sun", "pin"] as const).map((g) => <Icon3D key={g} glyph={g} tone={t} size={56} active={iconActive} />)}
                </div>
              ))}
            </Row>
            <Row label="Clay tile · rests tilted back 10°, straightens and lifts on hover">
              <ClayTile icon="mountain" /><ClayTile icon="river" /><ClayTile icon="lotus" />
            </Row>
          </Kit>

          <Kit id="core" title="Core · Button, Field, Villa card" node="2-27">
            <Row label="Button · Primary / Light / Outline">
              <Button>Book a private visit</Button>
              <Button variant="light" className="shadow-md">Book a private visit</Button>
              <Button variant="outline">Book a private visit</Button>
            </Row>
            <Row label="Button · Outline light" className="rounded-2xl bg-sky-night p-6">
              <Button variant="outline-light">Book a private visit</Button>
            </Row>
            <Row label="Field + form validation (submit empty to see garnet errors)">
              <div className="w-full max-w-[720px]"><VisitForm /></div>
            </Row>
            <Row label="Base villa card">
              <article className="group w-[320px] overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl">
                <div className="relative aspect-[4/3]"><Image src={images.ridgeVilla.src} alt="" fill sizes="320px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
                <div className="p-5"><p className="eyebrow !text-[12px] text-sky-deep">Mountain view</p><p className="mt-1 text-[22px] font-bold">The Ridge Villa</p><p className="mt-1 text-[14px] text-graphite">[3] BHK · [X,XXX] sq ft · from ₹[Price]</p></div>
              </article>
            </Row>
          </Kit>

          <Kit id="d1" title="Design 1 · Forma kit" node="24-110">
            <Row label="D1 / Pill button · Solid / Cream / Outline (hover lifts, press insets)">
              <BevelPill>Book a private visit</BevelPill>
              <BevelPill variant="cream">Book a private visit</BevelPill>
              <BevelPill variant="outline">Request floor plans</BevelPill>
            </Row>
            <Row label="D1 / Section label · D1 / 3D orb arrow">
              <span className="inline-flex rounded-full border border-ink/30 px-4 py-[9px] text-[13px] font-semibold leading-none tracking-[0.06em]">01 — THE ESTATE</span>
              <span className="group grid size-14 place-items-center rounded-full shadow-[inset_0_-3px_6px_rgba(17,45,72,.25),0_10px_9px_rgba(17,45,72,.35)] transition-transform duration-300 hover:rotate-45 hover:scale-[1.06]" style={{ background: "radial-gradient(circle at 65% 75%, #475466 0%, #2c3744 37.5%, #1f2832 56%, #111921 75%)" }}><ArrowUpRight color="var(--cream)" /></span>
            </Row>
          </Kit>

          <Kit id="d2" title="Design 2 · Walkthrough kit" node="25-114" dark>
            <Row label="D2 / Hotspot · hover or focus to open">
              <div className="relative h-[200px] w-full max-w-[560px] overflow-hidden rounded-2xl">
                <Image src={images.walk6.src} alt="" fill sizes="560px" className="object-cover opacity-70" />
                <HotspotPin h={{ x: 30, y: 50, title: "Pool and deck", note: "On the valley side" }} i={0} onTap={() => {}} />
                <HotspotPin h={{ x: 80, y: 40, title: "[Room label]", note: "[Hotspot copy]" }} i={1} onTap={() => {}} />
              </div>
            </Row>
            <Row label="D2 / Chapter bar · Step 1–8">
              <div className="w-full">
                <input type="range" min={0} max={7} value={ring} onChange={(e) => setRing(+e.target.value)} aria-label="Step" className="mb-3 w-full max-w-[400px] accent-[var(--brass)]" />
                <div className="relative h-px bg-cream/25"><div className="absolute inset-y-0 left-0 bg-brass transition-[width]" style={{ width: `${((ring + 0.5) / 8) * 100}%` }} /></div>
                <ol className="mt-2 grid grid-cols-4 tablet:grid-cols-8 text-[12px] font-semibold uppercase tracking-[0.14em]">
                  {["Arrival", "Approach", "Entrance", "Living", "Master suite", "Whole villa", "Deck", "Visit"].map((l, i) => (
                    <li key={l} className={i === ring ? "text-brass" : i < ring ? "text-cream/75" : "text-cream/50"}>{String(i + 1).padStart(2, "0")} {l}</li>
                  ))}
                </ol>
              </div>
            </Row>
          </Kit>

          <Kit id="d3" title="Design 3 · Nocturne kit" node="26-114" dark>
            <Row label="D3 / Glow button (halo grows on hover)">
              <GlowButton>Book a private visit</GlowButton>
            </Row>
            <Row label="D3 / Pager (click a dot)">
              <div className="flex items-center gap-[10px]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <button key={i} type="button" aria-label={`Card ${i + 1}`} onClick={() => setRing(i)} className="grid h-11 place-items-center">
                    {i === ring % 5 ? <motion.span layoutId="kit-pager" className="block h-2 w-7 rounded bg-brass" /> : <span className="block size-2 rounded bg-cream/35" />}
                  </button>
                ))}
              </div>
            </Row>
            <Row label="D3 / Ring card · depth poses (far / side / centre)">
              <div className="flex items-center justify-center gap-0 [perspective:1200px]">
                {[[-48, -260], [-26, -90], [0, 0], [26, -90], [48, -260]].map(([r, z], i) => (
                  <div key={i} className="relative -mx-6 h-[220px] w-[150px] overflow-hidden rounded-2xl shadow-xl" style={{ transform: `translateZ(${z}px) rotateY(${r}deg)`, zIndex: 5 - Math.abs(i - 2) }}>
                    <Image src={images.blueHourVilla.src} alt="" fill sizes="150px" className="object-cover" />
                    <div className="absolute inset-0 bg-black" style={{ opacity: Math.abs(i - 2) * 0.22 }} />
                  </div>
                ))}
              </div>
            </Row>
            <Row label="D3 / Spa glass panel">
              <div className="relative w-full max-w-[560px] overflow-hidden rounded-2xl">
                <Image src={images.spa.src} alt="" fill sizes="560px" className="object-cover" />
                <div className="relative m-6 rounded-2xl border border-white/25 bg-[rgba(17,45,72,.55)] p-8 backdrop-blur-[14px]">
                  <p className="eyebrow text-brass">Sukham membership</p>
                  <p className="font-display mt-3 text-[30px] leading-[1.16]">Lifetime wellness, written into your deed.</p>
                </div>
              </div>
            </Row>
          </Kit>

          <Kit id="d4" title="Design 4 · Resort kit" node="27-114">
            <Row label="D4 / Round badge · D4 / Feature card">
              <div className="flex size-[150px] flex-col items-center justify-center rounded-full border border-white/50 text-center text-cream shadow-[0_14px_14px_rgba(17,45,72,.35)] [animation:float-y_2.5s_ease-in-out_infinite_alternate]" style={{ background: "radial-gradient(circle at 60% 70%, rgba(51,92,133,.95) 0%, rgba(34,68,102,.9) 50%, rgba(17,45,72,.85) 100%)" }}>
                <span className="font-display text-[22px]">Lifetime</span><span className="text-[14px] leading-[1.3]">Sukham<br />membership</span>
              </div>
              <article className="group flex w-[320px] flex-col items-center gap-4 rounded-[28px] border border-linen bg-white/70 px-7 pt-9 pb-10 text-center shadow-[0_14px_15px_rgba(17,45,72,.16)] hover:shadow-xl transition-shadow">
                <ClayTile icon="mountain" size={150} />
                <p className="text-[24px] font-bold">Mountain side</p>
              </article>
            </Row>
            <Row label="D4 / Wide villa card · hover: rotateX 4°, translateZ 24, arrow turns brass">
              <a href="#d4" className="group block w-full max-w-[560px] [perspective:1200px]">
                <article className="overflow-hidden rounded-[28px] bg-white shadow-md transition-[transform,box-shadow] duration-300 group-hover:[transform:rotateX(4deg)_translateZ(24px)] group-hover:shadow-xl">
                  <div className="relative h-[240px]"><Image src={images.riverVilla.src} alt="" fill sizes="560px" className="object-cover" /></div>
                  <div className="flex items-center justify-between p-6"><p className="font-display text-[24px]">The River Villa</p><span className="grid size-12 place-items-center rounded-full border border-ink/20 transition-all group-hover:translate-x-1 group-hover:bg-brass"><ArrowRight /></span></div>
                </article>
              </a>
            </Row>
          </Kit>

          <Kit id="d5" title="Design 5 · Monolith kit" node="28-120">
            <Row label="D5 / Villa row · hover fills the numeral with brass and lifts the row">
              <Toggle on={rowHover} set={setRowHover} label="Force hover" />
              <div className="w-full [perspective:1400px]">
                <div className={`group grid grid-cols-[auto_1fr_auto] items-center gap-6 rounded-2xl px-6 py-6 transition-[transform,background-color,box-shadow] duration-300 hover:bg-cream hover:shadow-xl hover:[transform:rotateX(-6deg)_translateZ(30px)] ${rowHover ? "bg-cream shadow-xl [transform:rotateX(-6deg)_translateZ(30px)]" : ""}`}>
                  <span className="relative font-display text-[72px] leading-none">
                    <span className="text-transparent [-webkit-text-stroke:1.5px_var(--monolith-navy)]">01</span>
                    <span className={`absolute inset-0 text-brass transition-[clip-path] duration-500 group-hover:[clip-path:inset(0_0_0_0)] ${rowHover ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"}`}>01</span>
                  </span>
                  <span className="font-display text-[28px] text-monolith-navy">The Ridge Villa</span>
                  <span className={`grid size-12 place-items-center rounded-full border border-monolith-navy/30 transition-colors group-hover:bg-ink group-hover:text-cream ${rowHover ? "bg-ink text-cream" : ""}`}><ArrowRight /></span>
                </div>
              </div>
            </Row>
            <Row label="D5 / Floating chip">
              <div className="rounded-2xl p-8" style={{ background: "linear-gradient(180deg,#c6e0f0,#e5f1f8)" }}>
                <div className="[perspective:900px]"><div className="flex w-[300px] flex-col gap-2 rounded-2xl border border-white/60 bg-white/35 p-6 text-monolith-navy shadow-lg backdrop-blur-[18px] [transform:rotateY(-22deg)] [animation:float-y_2.5s_ease-in-out_infinite_alternate]"><span className="font-display text-[28px]">Lifetime</span><span className="text-[15px] font-semibold">Sukham premium membership</span></div></div>
              </div>
            </Row>
          </Kit>
        </div>
      </main>
    </VisitProvider>
  );
}
