"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Status = "idle" | "submitting" | "done";
type Errors = { name?: string; email?: string; message?: string };

const fieldClass =
  "w-full border-b border-line bg-transparent py-3.5 font-sans text-[16px] text-ivory outline-none transition-colors duration-500 placeholder:text-ivory-faint focus:border-gold";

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
            role="status"
            className="border border-line bg-ink-soft p-8 md:p-10"
          >
            <span className="label-micro text-gold">Received</span>
            <p className="mt-5 max-w-[26ch] font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.15] tracking-[-0.015em] text-ivory">
              Message received. I&rsquo;ll respond if there is a clear fit.
            </p>
            <button
              type="button"
              onClick={() => {
                setValues({ name: "", email: "", message: "" });
                setStatus("idle");
              }}
              className="link-underline label-micro mt-8 inline-block min-h-[28px] text-ivory-muted transition-colors duration-400 hover:text-ivory"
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
            className="space-y-9"
          >
            <div className="flex flex-col gap-2.5">
              <label htmlFor="name" className="label-micro text-ivory-muted">
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className={fieldClass}
                aria-invalid={!!errors.name}
              />
              {errors.name ? (
                <span className="label-micro text-gold">{errors.name}</span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2.5">
              <label htmlFor="email" className="label-micro text-ivory-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@company.com"
                className={fieldClass}
                aria-invalid={!!errors.email}
              />
              {errors.email ? (
                <span className="label-micro text-gold">{errors.email}</span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2.5">
              <label htmlFor="message" className="label-micro text-ivory-muted">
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
                <span className="label-micro text-gold">{errors.message}</span>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex min-h-[44px] items-center gap-3 border border-line-strong bg-ivory px-7 py-3.5 label-micro !text-ink transition-colors duration-500 hover:border-gold hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send Message"}
              <span
                aria-hidden
                className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
