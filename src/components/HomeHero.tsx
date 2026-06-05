"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

function fade(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  };
}

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 120% 85% at 100% 0%, color-mix(in oklab, var(--color-graphite) 16%, transparent), transparent 52%)",
          }}
        />
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              "radial-gradient(ellipse 110% 80% at 0% 100%, color-mix(in oklab, var(--color-graphite) 20%, transparent), transparent 58%)",
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              "radial-gradient(ellipse 100% 75% at 0% 100%, color-mix(in oklab, var(--color-bronze) 12%, transparent), transparent 55%)",
          }}
        />
      </div>
      <div className="relative z-10 shell flex flex-1 flex-col justify-center pb-20 pt-36 md:pt-40">
        <motion.div {...fade(0.1)}>
          <span className="label-mono text-bronze">
            Founder / Builder / Babson College
          </span>
        </motion.div>

        <div className="mt-6 overflow-hidden pb-[0.2em] md:mt-8">
          <motion.h1
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.2 }}
            className="block font-serif text-[clamp(2.6rem,9vw,7.5rem)] font-normal leading-[1.08] tracking-[-0.04em] text-obsidian"
          >
            Riyad Scally
          </motion.h1>
        </div>

        <motion.p
          {...fade(0.45)}
          className="mt-7 max-w-[780px] font-serif text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.22] tracking-[-0.01em] text-obsidian"
        >
          Founder and AI-assisted full-stack builder at Babson College.
        </motion.p>

        <motion.p
          {...fade(0.6)}
          className="mt-6 max-w-[640px] text-[17px] leading-[1.65] text-charcoal md:text-[18px]"
        >
          I build practical SaaS products, compete in hackathons, and use
          AI-assisted development to turn business problems into working MVPs.
        </motion.p>

        <motion.div {...fade(0.75)} className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/work">View Selected Work</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact
          </ButtonLink>
        </motion.div>
      </div>

    </section>
  );
}
