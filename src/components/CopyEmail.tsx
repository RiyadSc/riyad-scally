"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { EASE } from "@/lib/motion";

type Props = {
  email: string;
  /** "display" renders the address as a large serif headline button. */
  variant?: "display" | "inline";
};

export function CopyEmail({ email, variant = "inline" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard unavailable: still show the address as feedback.
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  }

  if (variant === "display") {
    return (
      <div className="relative inline-block">
        <MagneticButton strength={0.14}>
          <button
            type="button"
            onClick={copy}
            className="group block break-all text-left font-display text-[clamp(1.6rem,4.6vw,4.2rem)] leading-[1.06] tracking-[-0.03em] text-ivory transition-colors duration-500 hover:text-gold"
            aria-label={`Copy email address ${email} to clipboard`}
          >
            {email}
            <span className="mt-2 block h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-editorial group-hover:scale-x-100" />
          </button>
        </MagneticButton>
        <span role="status" aria-live="polite">
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="label-micro absolute -bottom-8 left-0 text-gold"
              >
                Copied to clipboard
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex min-h-[44px] items-center gap-3 text-left font-mono text-[13px] tracking-[0.04em] text-ivory transition-colors duration-400 hover:text-gold"
      aria-label={`Copy email address ${email} to clipboard`}
    >
      <span className="link-underline">{email}</span>
      <span role="status" aria-live="polite" className="label-micro text-gold">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
