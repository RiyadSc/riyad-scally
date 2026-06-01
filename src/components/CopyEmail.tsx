"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard may be unavailable; still surface the confirmation.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-3 text-left"
    >
      <span className="link-underline font-serif text-[clamp(1.5rem,3vw,2.25rem)] tracking-[-0.01em] text-obsidian">
        {email}
      </span>
      <span className="relative inline-flex h-5 min-w-[80px] items-center">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze"
            >
              Email copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/50 transition-colors group-hover:text-charcoal"
            >
              Copy
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
