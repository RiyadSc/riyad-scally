"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "submitting" | "done";
type Errors = { name?: string; email?: string; message?: string };

const fieldClass =
  "w-full border-b border-hairline bg-transparent py-3 font-sans text-[16px] text-obsidian outline-none transition-colors duration-300 placeholder:text-charcoal/40 focus:border-bronze";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update(key: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Add your name.";
    if (!values.email.trim()) next.email = "Add an email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "That email looks off.";
    if (!values.message.trim()) next.message = "Add a short message.";
    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    // No backend wired yet: simulate a send so the UX is complete.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("done");
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-[4px] border border-hairline bg-paper p-8 md:p-10"
          >
            <span className="label-mono text-bronze">Received</span>
            <p className="mt-4 font-serif text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.01em] text-obsidian">
              Message received. I&rsquo;ll respond if there is a clear fit.
            </p>
            <button
              type="button"
              onClick={() => {
                setValues({ name: "", email: "", message: "" });
                setStatus("idle");
              }}
              className="link-underline mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-charcoal hover:text-obsidian"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-8"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/70"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className={fieldClass}
                aria-invalid={!!errors.name}
              />
              {errors.name ? (
                <span className="font-mono text-[11px] tracking-wide text-[#7a3b34]">
                  {errors.name}
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/70"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@company.com"
                className={fieldClass}
                aria-invalid={!!errors.email}
              />
              {errors.email ? (
                <span className="font-mono text-[11px] tracking-wide text-[#7a3b34]">
                  {errors.email}
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/70"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell me what you're working on or what you want to discuss."
                className={`${fieldClass} resize-none`}
                aria-invalid={!!errors.message}
              />
              {errors.message ? (
                <span className="font-mono text-[11px] tracking-wide text-[#7a3b34]">
                  {errors.message}
                </span>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex items-center gap-3 rounded-[2px] bg-graphite px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-ivory transition-all duration-300 ease-luxe will-change-transform hover:-translate-y-0.5 hover:bg-bronze hover:text-obsidian active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-graphite dark:text-bronze dark:hover:bg-bronze dark:hover:text-graphite"
            >
              {status === "submitting" ? "Sending…" : "Send Message"}
              <span className="inline-block transition-transform duration-300 ease-luxe group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
