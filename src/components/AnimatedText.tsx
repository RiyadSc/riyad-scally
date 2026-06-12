"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  /** Each entry renders as one masked line. Strings or rich nodes. */
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** Animate on mount instead of on scroll into view. */
  immediate?: boolean;
  /** Extra vertical inset for script/display faces with long ascenders/descenders. */
  scriptSafe?: boolean;
};

/** Editorial line-mask reveal: each line rises out of an overflow-hidden mask. */
export function AnimatedText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.11,
  as: Tag = "div",
  immediate = false,
  scriptSafe = false,
}: Props) {
  const reduced = useReducedMotion();

  function lineInsetFor(index: number): string {
    if (!scriptSafe) return "py-[0.1em]";
    const isFirst = index === 0;
    const isLast = index === lines.length - 1;
    if (lines.length === 1) return "py-[0.26em]";
    if (isFirst) return "pt-[0.26em] pb-[0.04em] -mb-[0.18em]";
    if (isLast) return "pt-[0.04em] pb-[0.26em]";
    return "py-[0.04em] -my-[0.18em]";
  }

  const viewportProps = immediate
    ? { animate: "visible" as const }
    : {
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-12% 0px" },
      };

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block will-change-transform ${lineInsetFor(i)} ${lineClassName ?? ""}`}
            initial="hidden"
            {...viewportProps}
            variants={{
              hidden: reduced ? { opacity: 0 } : { y: "112%", opacity: 0.001 },
              visible: reduced ? { opacity: 1 } : { y: "0%", opacity: 1 },
            }}
            transition={{
              duration: reduced ? 0.3 : 1.05,
              delay: delay + i * (reduced ? 0 : stagger),
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
