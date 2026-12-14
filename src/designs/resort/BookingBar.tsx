"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { villas } from "@/lib/content";
import { ArrowRight } from "@/components/ui/icons";
import { useVisit } from "@/components/ui/VisitDialog";

const views = ["Mountains & river", "Mountain view", "River view"];
const tabs = ["Visit", "Brochure", "Call back"] as const;

type FieldKey = "villa" | "view" | "date";

function nextDays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  for (let i = 1; out.length < n; i++) {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    out.push(x);
  }
  return out;
}
const fmt = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

/**
 * D4 / Booking bar (27:145). Rises from +30 px with a soft overshoot at 0.9 s.
 * Clicking a field moves it into "Choosing" (white fill, lifted shadow) and opens a
 * dropdown / date list that fades and scales from 0.98. Past the hero it docks as a
 * compact sticky pill (desktop/tablet) or a bottom action bar (mobile).
 */
export default function BookingBar() {
  const [open, setOpen] = useState<FieldKey | null>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Visit");
  const [val, setVal] = useState({ villa: "The Ridge Villa", view: "Mountains & river", date: "Choose a date" });
  const [docked, setDocked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visit = useVisit();

  useEffect(() => {
    const anchor = ref.current!;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(anchor);
    const off = (e: MouseEvent) => !(e.target as HTMLElement).closest("[data-bb]") && setOpen(null);
    document.addEventListener("pointerdown", off);
    return () => {
      io.disconnect();
      document.removeEventListener("pointerdown", off);
    };
  }, []);

  const options: Record<FieldKey, string[]> = {
    villa: villas.map((v) => v.name),
    view: views,
    date: nextDays(6).map(fmt),
  };
  const labels: Record<FieldKey, string> = { villa: "VILLA", view: "VIEW", date: "VISIT DATE" };
  const cta = tab === "Visit" ? "Book a private visit" : tab === "Brochure" ? "Download brochure" : "Request a call back";

  const field = (k: FieldKey, compact?: boolean) => (
    <div className="relative min-w-0 flex-1" data-bb>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open === k}
        onClick={() => setOpen(open === k ? null : k)}
        className={`relative flex w-full flex-col items-start gap-1.5 rounded-full text-left ${compact ? "px-4 py-2" : "px-[26px] py-[10px]"}`}
      >
        {open === k && (
          <motion.span layoutId={compact ? "bb-choose-c" : "bb-choose"} className="absolute inset-0 rounded-full bg-white shadow-lg" transition={{ type: "spring", stiffness: 260, damping: 26 }} />
        )}
        <span className="relative text-[12px] font-semibold leading-none tracking-[0.14em] text-graphite">{labels[k]}</span>
        <span className={`relative truncate font-semibold leading-[1.2] text-ink ${compact ? "text-[15px]" : "text-[17px]"}`}>{val[k]}</span>
      </button>
      <AnimatePresence>
        {open === k && (
          <motion.ul
            role="listbox"
            aria-label={labels[k]}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={`absolute left-0 z-30 w-[260px] origin-top rounded-2xl bg-white p-2 shadow-xl ${docked ? "top-full mt-2" : "bottom-full mb-3 desktop:bottom-auto desktop:top-full desktop:mb-0 desktop:mt-3"}`}
          >
            {options[k].map((o) => (
              <li key={o}>
                <button
                  type="button"
                  role="option"
                  aria-selected={val[k] === o}
                  onClick={() => { setVal((v) => ({ ...v, [k]: o })); setOpen(null); }}
                  className={`flex min-h-11 w-full items-center rounded-xl px-4 text-left text-[15px] font-semibold hover:bg-sky-wash ${val[k] === o ? "text-sky-deep" : "text-ink"}`}
                >
                  {o}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );

  const cta_ = (compact?: boolean) => (
    <button
      type="button"
      onClick={visit}
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-sky-deep font-semibold text-cream transition-colors hover:bg-[#1f4c70] ${compact ? "min-h-11 px-5 text-[14px]" : "min-h-[58px] px-[30px] text-[15px]"}`}
    >
      {cta}
      <ArrowRight className="transition-transform group-hover:translate-x-1" />
    </button>
  );

  return (
    <>
      {/* In-hero bar (overlaps the bottom edge of the hero card) */}
      <div ref={ref} className="rb-bar relative z-20 mx-auto -mt-[92px] w-[calc(100%-24px)] max-w-[1000px]">
        <div className="mb-2 flex justify-center gap-1" role="tablist" aria-label="What would you like?">
          <LayoutGroup id="bb-tabs">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className="relative min-h-9 rounded-full px-4 text-[13px] font-semibold text-cream"
              >
                {tab === t && <motion.span layoutId="bb-tab" className="absolute inset-0 rounded-full bg-[rgba(17,45,72,.55)] backdrop-blur-md" />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>
        <LayoutGroup id="bb-main">
          <div className="flex flex-col gap-1 rounded-[28px] desktop:rounded-full bg-cream p-3 desktop:h-24 desktop:flex-row desktop:items-center desktop:pl-10 desktop:pr-3.5 desktop:py-0 shadow-[inset_0_2px_2px_#fff,0_4px_5px_rgba(17,45,72,.08),0_28px_28px_rgba(17,45,72,.3)]">
            <div className="grid grid-cols-1 tablet:grid-cols-3 desktop:flex desktop:flex-1 desktop:divide-x desktop:divide-linen">
              {field("villa")}
              {field("view")}
              {field("date")}
            </div>
            <div className="mt-2 desktop:mt-0 [&>button]:w-full desktop:[&>button]:w-auto">{cta_()}</div>
          </div>
        </LayoutGroup>
      </div>

      {/* Docked versions */}
      <AnimatePresence>
        {docked && (
          <>
            <motion.div
              data-bb
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="fixed left-1/2 top-3 z-[60] hidden w-[min(760px,calc(100%-40px))] -translate-x-1/2 tablet:block"
            >
              <LayoutGroup id="bb-dock">
                <div className="flex items-center gap-1 rounded-full bg-cream/95 py-1.5 pl-4 pr-1.5 shadow-xl backdrop-blur">
                  {field("villa", true)}
                  {field("view", true)}
                  {field("date", true)}
                  {cta_(true)}
                </div>
              </LayoutGroup>
            </motion.div>
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="fixed inset-x-0 bottom-0 z-[60] flex items-center justify-between gap-3 border-t border-linen bg-cream/95 px-5 py-3 backdrop-blur tablet:hidden"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-graphite">{val.villa.toUpperCase()}</p>
                <p className="truncate text-[14px] font-semibold text-ink">{val.date}</p>
              </div>
              {cta_(true)}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
