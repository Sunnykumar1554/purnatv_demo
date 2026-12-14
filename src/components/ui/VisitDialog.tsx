"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import VisitForm from "./VisitForm";
import { CloseIcon } from "./icons";

const Ctx = createContext<() => void>(() => {});
/** Returns a function that opens the visit dialog. */
export const useVisit = () => useContext(Ctx);

/** Provides the "Book a private visit" dialog to every button on a page. */
export function VisitProvider({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const show = useCallback(() => {
    opener.current = document.activeElement as HTMLElement;
    setOpen(true);
  }, []);
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else {
      window.__lenis?.start();
      opener.current?.focus?.();
    }
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const dark = tone === "dark";
  return (
    <Ctx.Provider value={show}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] grid place-items-end tablet:place-items-center bg-[rgba(17,25,33,.55)] backdrop-blur-[6px] p-0 tablet:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="visit-title"
              data-lenis-prevent
              className={`relative max-h-[92svh] w-full overflow-auto rounded-t-[24px] tablet:max-w-[720px] tablet:rounded-[24px] p-6 tablet:p-10 ${dark ? "on-dark bg-sky-night text-cream" : "bg-cream text-ink"}`}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
            >
              <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(false)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-current/25">
                <CloseIcon />
              </button>
              <p className={`eyebrow ${dark ? "text-brass" : "text-sky-deep"}`}>Private visit</p>
              <h2 id="visit-title" className="mt-3 mb-8 text-[32px] tablet:text-[40px] font-bold leading-[1.06] tracking-[-0.02em]">
                Walk the land before you decide.
              </h2>
              <VisitForm tone={tone} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
