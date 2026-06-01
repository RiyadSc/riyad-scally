"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CaseSection } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

function sectionId(label: string) {
  const part = label.split("/").pop() ?? label;
  return part.trim().toLowerCase().replace(/\s+/g, "-");
}

export function CaseStudyBody({
  sections,
  pullQuote,
}: {
  sections: CaseSection[];
  pullQuote: string;
}) {
  const items = sections.map((s) => ({
    id: sectionId(s.label),
    name: (s.label.split("/").pop() ?? s.label).trim(),
  }));
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const quoteAfter = Math.min(2, sections.length - 1);

  return (
    <div className="shell grid gap-12 pb-24 md:grid-cols-[220px_1fr] md:gap-16 lg:gap-24">
      {/* Sticky TOC */}
      <aside className="hidden md:block">
        <div className="sticky top-32">
          <div className="label-mono mb-5 text-charcoal/60">Contents</div>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`group flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                    active === item.id
                      ? "text-obsidian"
                      : "text-charcoal/55 hover:text-charcoal"
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active === item.id
                        ? "w-7 bg-bronze"
                        : "w-3 bg-hairline group-hover:w-5"
                    }`}
                  />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Content */}
      <div className="max-w-[680px]">
        {sections.map((section, i) => (
          <div key={section.label}>
            <motion.section
              id={sectionId(section.label)}
              className="scroll-mt-32 border-t border-hairline py-12 first:border-t-0 first:pt-0 md:py-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="label-mono text-bronze">{section.label}</span>
              <h2 className="mt-5 font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] tracking-[-0.02em] text-obsidian">
                {section.heading}
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[1.75] text-charcoal">
                {section.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </motion.section>

            {i === quoteAfter ? (
              <motion.blockquote
                className="my-6 border-l-2 border-bronze py-4 pl-7 md:my-10 md:pl-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <p className="max-w-[22ch] font-serif text-[clamp(1.7rem,3.4vw,2.6rem)] italic leading-[1.12] tracking-[-0.02em] text-obsidian">
                  {pullQuote}
                </p>
              </motion.blockquote>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
