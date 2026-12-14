"use client";
import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

type Base = { children: ReactNode; className?: string; arrow?: boolean | "diag" };
type AsLink = Base & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href">;
type AsButton = Base & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;
type Props = AsLink | AsButton;

function Shell({ className, children, ...rest }: Props & { className: string }) {
  if ("href" in rest && rest.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { href, arrow: _a, ...a } = rest as AsLink;
    return <a href={href} className={className} {...a}>{children}</a>;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { arrow: _a, ...b } = rest as AsButton;
  return <button type="button" className={className} {...b}>{children}</button>;
}

const nudge = "transition-transform duration-200 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-x-1";
const nudgeDiag = "transition-transform duration-200 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5";

function Arrow({ arrow, color }: { arrow: Base["arrow"]; color: string }) {
  if (!arrow) return null;
  return arrow === "diag" ? <ArrowUpRight color={color} className={nudgeDiag} /> : <ArrowRight color={color} className={nudge} />;
}

const core = "group relative inline-flex min-h-[44px] items-center gap-[10px] rounded-full px-[30px] py-[19px] text-[15px] font-semibold leading-none tracking-[0.02em] whitespace-nowrap transition-[background-color,box-shadow,transform] duration-200";

/** Core / Button (2:44): Primary, Light, Outline, Outline light */
export function Button({ variant = "primary", ...p }: Props & { variant?: "primary" | "light" | "outline" | "outline-light" }) {
  const v = {
    primary: "bg-sky-deep text-cream hover:bg-[#1f4c70] hover:shadow-md",
    light: "bg-cream text-ink hover:bg-white hover:shadow-md",
    outline: "border-[1.2px] border-ink text-ink hover:bg-ink/5",
    "outline-light": "border-[1.2px] border-cream text-cream hover:bg-cream/10",
  }[variant];
  const arrowColor = variant === "primary" || variant === "outline-light" ? "var(--cream)" : "var(--ink)";
  return (
    <Shell {...p} className={`${core} ${v} ${p.className ?? ""}`}>
      {p.children}
      <Arrow arrow={p.arrow ?? true} color={arrowColor} />
    </Shell>
  );
}

/** D1 / Pill button: bevelled 3D pill. Lifts 2 px with a deeper shadow on hover, inset on press. */
export function BevelPill({ variant = "solid", size = "md", ...p }: Props & { variant?: "solid" | "cream" | "outline"; size?: "sm" | "md" }) {
  const pad = size === "sm" ? "px-5 py-[11px]" : "px-[26px] py-4";
  const v = {
    solid:
      "bg-ink text-cream shadow-[inset_0_-2px_4px_rgba(17,45,72,.14),inset_0_1.5px_1px_rgba(255,255,255,.22),0_1px_1px_rgba(17,45,72,.08),0_6px_7px_rgba(17,45,72,.24)] hover:shadow-[inset_0_-2px_4px_rgba(17,45,72,.14),inset_0_1.5px_1px_rgba(255,255,255,.22),0_2px_2px_rgba(17,45,72,.1),0_14px_18px_rgba(17,45,72,.3)]",
    cream:
      "bg-cream text-ink shadow-[inset_0_-2px_4px_rgba(17,45,72,.14),inset_0_1.5px_1px_rgba(255,255,255,.9),0_1px_1px_rgba(17,45,72,.08),0_6px_7px_rgba(17,45,72,.24)] hover:shadow-[inset_0_-2px_4px_rgba(17,45,72,.14),inset_0_1.5px_1px_rgba(255,255,255,.9),0_2px_2px_rgba(17,45,72,.1),0_14px_18px_rgba(17,45,72,.3)]",
    outline: "bg-white/40 border border-ink/45 text-ink hover:bg-white/70 hover:shadow-md",
  }[variant];
  const arrowColor = variant === "solid" ? "var(--cream)" : "var(--ink)";
  return (
    <Shell
      {...p}
      className={`group relative inline-flex min-h-[44px] items-center gap-[10px] rounded-full ${pad} text-[15px] font-semibold leading-none whitespace-nowrap transition-[transform,box-shadow,background-color] duration-200 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_0_2px_6px_rgba(17,45,72,.35)] ${v} ${p.className ?? ""}`}
    >
      {p.children}
      <Arrow arrow={p.arrow ?? "diag"} color={arrowColor} />
    </Shell>
  );
}

/** D3 / Glow button: cream button lit like a window; brass halo grows 22 → 36 px on hover. */
export function GlowButton(p: Props) {
  return (
    <Shell
      {...p}
      className={`group relative inline-flex min-h-[44px] items-center gap-[10px] rounded-full bg-gradient-to-b from-[#fffcf5] to-cream px-[30px] py-[18px] text-[15px] font-semibold leading-none text-ink whitespace-nowrap shadow-[inset_0_-2px_4px_rgba(199,162,91,.25),0_8px_18px_rgba(17,45,72,.45),0_0_22px_rgba(199,162,91,.3)] transition-shadow duration-300 hover:shadow-[inset_0_-2px_4px_rgba(199,162,91,.25),0_8px_18px_rgba(17,45,72,.45),0_0_36px_rgba(199,162,91,.6)] ${p.className ?? ""}`}
    >
      {p.children}
      <Arrow arrow={p.arrow ?? true} color="var(--ink)" />
    </Shell>
  );
}
