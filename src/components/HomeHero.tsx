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
    <section className="relative flex min-h-[92svh] flex-col">
      <div className="shell flex flex-1 flex-col justify-center pb-20 pt-36 md:pt-40">
        <motion.div {...fade(0.1)}>
          <span className="label-mono text-bronze">
            Founder / Builder / Babson College
          </span>
        </motion.div>

        <div className="mt-6 overflow-hidden md:mt-8">
          <motion.h1
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.2 }}
            className="font-serif text-[clamp(2.6rem,9vw,7.5rem)] font-normal leading-[0.95] tracking-[-0.04em] text-obsidian"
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

      <motion.div
        {...fade(0.9)}
        className="shell flex items-center gap-4 pb-10"
      >
        <motion.span
          aria-hidden
          className="block w-px bg-bronze"
          initial={{ height: 0 }}
          animate={{ height: 28 }}
          transition={{
            duration: 0.7,
            ease: EASE,
            delay: 1,
          }}
        />
        <span className="label-mono text-charcoal/70">Selected Work Below</span>
      </motion.div>
    </section>
  );
}
