"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  className?: string;
  delay?: number;
  strong?: boolean;
};

/** Horizontal rule that draws itself left-to-right when scrolled into view. */
export function Hairline({ className, delay = 0, strong = false }: Props) {
  const reduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className ?? ""}`} aria-hidden>
      <motion.div
        className={`h-px w-full origin-left ${
          strong ? "bg-line-strong" : "bg-line"
        }`}
        initial={{ scaleX: reduced ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-6% 0px" }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      />
    </div>
  );
}
