"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon, ArrowRight } from "./icons";
import { villas } from "@/lib/content";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  villa: z.string().min(1, "Choose a villa."),
  date: z.string().min(1, "Choose a preferred date."),
  consent: z.literal(true, { message: "Please agree so we can call you." }),
});
type Values = z.infer<typeof schema>;

/**
 * Visit form (front end only). Inline garnet validation beside each field,
 * 400 ms loading state, then the success panel.
 */
export default function VisitForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState } = useForm<Values>({ resolver: zodResolver(schema), mode: "onTouched" });
  const { errors, isSubmitting } = formState;
  const dark = tone === "dark";
  const field = `h-12 w-full rounded-[4px] border px-4 text-[16px] font-medium outline-none transition-[border-color,box-shadow] duration-200 focus:border-sky-deep focus:shadow-[0_0_0_3px_rgba(39,89,129,.18)] ${dark ? "border-white/30 bg-white/10 text-cream placeholder:text-sky-100/60" : "border-linen bg-white text-ink placeholder:text-graphite/60"}`;
  const label = `mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-sky-100" : "text-graphite"}`;
  const err = (m?: string) =>
    m ? <p role="alert" className={`mt-1.5 text-[13px] font-semibold ${dark ? "text-[#e9a59b]" : "text-garnet"}`}>{m}</p> : null;

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 400));
    setDone(true);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="ok"
            role="status"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex flex-col items-start gap-4 rounded-2xl p-8 ${dark ? "bg-white/10 text-cream" : "bg-white text-ink shadow-md"}`}
          >
            <CheckIcon color={dark ? "var(--brass)" : "var(--sky-deep)"} />
            <p className="text-[22px] font-bold leading-snug">Thank you. Our team will call you within [X] hours to confirm your visit.</p>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f7a4d] px-6 py-3 text-[15px] font-semibold text-white"
            >
              Chat on WhatsApp <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid gap-5 tablet:grid-cols-2"
          >
            <div>
              <label htmlFor="vf-name" className={label}>Name</label>
              <input id="vf-name" autoComplete="name" className={field} aria-invalid={!!errors.name} {...register("name")} />
              {err(errors.name?.message)}
            </div>
            <div>
              <label htmlFor="vf-mobile" className={label}>Mobile</label>
              <div className="flex gap-2">
                <span className={`${field} !w-auto grid place-items-center`}>+91</span>
                <input id="vf-mobile" inputMode="numeric" autoComplete="tel-national" maxLength={10} className={field} aria-invalid={!!errors.mobile} {...register("mobile")} />
              </div>
              {err(errors.mobile?.message)}
            </div>
            <div>
              <label htmlFor="vf-email" className={label}>Email</label>
              <input id="vf-email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} {...register("email")} />
              {err(errors.email?.message)}
            </div>
            <div>
              <label htmlFor="vf-villa" className={label}>Villa of interest</label>
              <select id="vf-villa" className={field} defaultValue="" aria-invalid={!!errors.villa} {...register("villa")}>
                <option value="" disabled>Choose a villa</option>
                {villas.map((v) => <option key={v.name}>{v.name}</option>)}
                <option>Not sure yet</option>
              </select>
              {err(errors.villa?.message)}
            </div>
            <div>
              <label htmlFor="vf-date" className={label}>Preferred date</label>
              <input id="vf-date" type="date" className={field} aria-invalid={!!errors.date} {...register("date")} />
              {err(errors.date?.message)}
            </div>
            <div className="tablet:col-span-2">
              <label className={`flex items-start gap-3 text-[15px] ${dark ? "text-sky-100" : "text-graphite"}`}>
                <input type="checkbox" className="mt-1 size-5 accent-[var(--sky-deep)]" {...register("consent")} />
                I agree to be contacted by Purnatv about my visit by phone, WhatsApp or email.
              </label>
              {err(errors.consent?.message)}
            </div>
            <div className="tablet:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group inline-flex min-h-[56px] items-center gap-2.5 rounded-full px-[30px] text-[15px] font-semibold transition-colors ${dark ? "bg-cream text-ink" : "bg-sky-deep text-cream"} disabled:opacity-70`}
              >
                {isSubmitting ? "Sending…" : "Book my visit"}
                {!isSubmitting && <ArrowRight className="transition-transform group-hover:translate-x-1" />}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
