"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

/** Viewport-triggered fade/rise. Falls back to opacity-only under reduced motion. */
export function Reveal({
  children,
  delay = 0,
  duration = 0.9,
  y = 26,
  className,
  once = true,
}: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-10% 0px" }}
      transition={{
        duration: reduced ? 0.3 : duration,
        delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
