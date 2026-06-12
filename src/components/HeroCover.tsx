"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MonogramSeal } from "@/components/MonogramSeal";
import { ButtonLink, ArrowLink } from "@/components/ui";
import { EASE } from "@/lib/motion";

function Meta({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay, ease: EASE }}
      className={`label-micro leading-[1.7] text-ivory-muted ${className ?? ""}`}
    >
      {children}
    </motion.p>
  );
}

export function HeroCover() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative grid min-h-[100svh] grid-rows-[auto_1fr_auto] overflow-hidden px-5 pb-7 pt-20 md:px-10 md:pt-24"
      aria-label="Cover"
    >
      {/* Atmosphere */}
      <motion.div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      {/* Hairline grid */}
      <div aria-hidden className="pointer-events-none absolute inset-x-5 inset-y-0 hidden justify-between md:inset-x-10 md:flex">
        <span className="w-px bg-line/40" />
        <span className="w-px bg-line/25" />
        <span className="w-px bg-line/25" />
        <span className="w-px bg-line/40" />
      </div>

      {/* Top metadata row */}
      <div className="relative z-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        <Meta delay={0.1}>
          Riyad Scally
          <br />
          Founder / Builder
          <br />
          Babson College
        </Meta>
        <Meta delay={0.2} className="hidden text-center md:block">
          Selected Work
          <br />
          2024—2026
        </Meta>
        <Meta delay={0.3} className="text-right">
          Boston / Startups
          <br />
          AI / SaaS / Execution
        </Meta>
      </div>

      {/* Center composition */}
      <div className="relative z-10 flex flex-col justify-center py-12">
        <div className="mx-auto w-full max-w-[1480px]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="mb-5 flex items-center gap-4 md:mb-7"
          >
            <span className="label-micro text-gold">001 / Index</span>
            <span aria-hidden className="h-px w-14 bg-line-strong" />
            <span className="label-micro text-ivory-faint">
              42.3601° N / 71.0589° W
            </span>
          </motion.div>

          <h1 className="sr-only">
            Riyad Scally — founder, builder, and AI-assisted operator at Babson
            College
          </h1>
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.45, ease: EASE }}
            aria-hidden
            className="font-script italic leading-none tracking-[-0.02em] text-ivory"
          >
            <span className="block text-[clamp(4.5rem,22vw,8rem)] md:text-[clamp(5rem,13.5vw,14rem)]">
              Riyad
            </span>
            <span className="-mt-[0.18em] block pl-[1.15em] text-[clamp(4.5rem,22vw,8rem)] md:-mt-[0.2em] md:pl-[1.35em] md:text-[clamp(5rem,13.5vw,14rem)]">
              Scally<span className="text-gold">.</span>
            </span>
          </motion.div>

          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.95, ease: EASE }}
              className="md:col-span-5"
            >
              <p className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-ivory">
                Founder, builder, and{" "}
                <em className="text-gold">AI-assisted operator</em>.
              </p>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.6] text-ivory-muted md:text-[1.05rem]">
                Building practical software from painful problems, fast
                validation, and founder-led execution.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2, ease: EASE }}
              className="flex flex-wrap items-center gap-7 md:col-span-5 md:col-start-8 md:justify-end"
            >
              <ButtonLink href="/work">View Selected Work</ButtonLink>
              <ArrowLink href="/contact">Contact</ArrowLink>
            </motion.div>
          </div>
        </div>

        {/* Seal */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
          className="absolute right-1 top-2 hidden text-ivory-muted lg:block"
        >
          <MonogramSeal size={104} />
        </motion.div>
      </div>

      {/* Bottom metadata row */}
      <div className="relative z-10 grid grid-cols-2 items-end gap-4 md:grid-cols-3">
        <Meta delay={1.35}>
          Available for serious collaboration
          <br />
          Startups / SaaS / AI / Product strategy
        </Meta>
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: EASE }}
          className="hidden flex-col items-center gap-2 md:flex"
        >
          <span className="label-micro text-ivory-faint">Scroll</span>
          <motion.span
            className="block h-9 w-px bg-line-strong"
            animate={reduced ? undefined : { scaleY: [1, 0.45, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
          />
        </motion.div>
        <Meta delay={1.45} className="text-right">
          © 2026
          <br />
          Built by a founder who ships
        </Meta>
      </div>
    </section>
  );
}
