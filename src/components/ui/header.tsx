"use client";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloseIcon, MenuIcon } from "./icons";
import { scrollToTarget } from "@/components/motion/SmoothScroll";

/** Header state: solid after 80 px; hides on scroll down, shows on scroll up. */
export function useHeaderState(threshold = 80) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const down = y > last + 2;
        const up = y < last - 2;
        setState((s) => ({
          scrolled: y > threshold,
          hidden: y < threshold * 3 ? false : down ? true : up ? false : s.hidden,
        }));
        last = y;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return state;
}

/** Fixed header shell: transparent over the hero, then glass/solid after 80 px; hide on down, show on up. */
export function HeaderShell({
  children,
  solidClass,
  className = "",
  label = "Main",
}: {
  children: ReactNode;
  solidClass: string;
  className?: string;
  label?: string;
}) {
  const { scrolled, hidden } = useHeaderState();
  return (
    <header
      aria-label={label}
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter,box-shadow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] ${scrolled ? solidClass : ""} ${hidden ? "-translate-y-full" : "translate-y-0"} ${className}`}
    >
      {children}
    </header>
  );
}

/** Mobile menu: round button that opens a full-screen sheet; links stagger in 60 ms. */
export function MobileMenu({
  links,
  tone = "light",
  sheetClass = "bg-cream text-ink",
  buttonClass,
  cta,
  wordmark,
}: {
  links: { label: string; href: string }[];
  tone?: "light" | "dark";
  sheetClass?: string;
  buttonClass?: string;
  cta?: ReactNode;
  wordmark?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const iconColor = tone === "dark" ? "var(--cream)" : "var(--ink)";
  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={buttonClass ?? `grid size-11 place-items-center rounded-full border ${tone === "dark" ? "border-cream/50 bg-white/10" : "border-ink/35 bg-white/45"} backdrop-blur-sm`}
      >
        <MenuIcon color={iconColor} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`fixed inset-0 z-[100] flex flex-col px-5 pt-5 pb-10 ${sheetClass}`}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.25, ease: [0.55, 0, 1, 0.45] } }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="flex items-center justify-between">
              {wordmark}
              <button type="button" autoFocus aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-current/30">
                <CloseIcon />
              </button>
            </div>
            <nav className="mt-14 flex flex-col gap-2" aria-label="Menu">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    if (l.href.startsWith("#")) {
                      e.preventDefault();
                      setOpen(false);
                      setTimeout(() => scrollToTarget(l.href), 300);
                    }
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  className="py-2 text-[40px] font-bold leading-tight tracking-[-0.02em]"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            {cta && (
              <motion.div className="mt-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {cta}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export const sectionLinks = [
  { label: "The Estate", href: "#estate" },
  { label: "Villas", href: "#villas" },
  { label: "Wellness", href: "#wellness" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#visit" },
];
