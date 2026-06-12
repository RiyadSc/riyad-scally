"use client";

import Image from "next/image";
import Link from "next/link";
import { archive } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

/**
 * Shipping archive: horizontal editorial rail on desktop,
 * stacked magazine panels on mobile.
 */
export function HackathonArchive() {
  return (
    <div>
      <div className="flex flex-col gap-14 md:snap-x md:snap-mandatory md:flex-row md:gap-0 md:overflow-x-auto md:pb-6 no-scrollbar">
        {archive.map((entry, i) => (
          <Reveal
            key={entry.project}
            delay={i * 0.08}
            className="md:w-[min(620px,58vw)] md:shrink-0 md:snap-start md:border-l md:border-line md:px-9 md:first:border-l-0 md:first:pl-0"
          >
            <article className="group">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-[-0.03em] text-ivory-faint transition-colors duration-700 group-hover:text-gold">
                  {entry.year}
                </span>
                <span className="label-micro text-gold">
                  {entry.result} / {entry.event}
                </span>
              </div>

              <Link
                href={`/case-studies/${entry.caseStudy}`}
                className="mt-7 block"
                aria-label={`${entry.project} — read the memo`}
              >
                <div className="overflow-hidden border border-line">
                  <Image
                    src={entry.image.src}
                    alt={entry.image.alt}
                    width={entry.image.width}
                    height={entry.image.height}
                    sizes="(max-width: 768px) 100vw, 620px"
                    className="block aspect-[4/3] h-auto w-full object-cover grayscale-[35%] transition-[transform,filter] duration-1000 ease-editorial group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-7 font-display text-[clamp(2rem,4vw,3rem)] italic leading-[0.95] tracking-[-0.025em] text-ivory transition-colors duration-500 group-hover:text-gold">
                  {entry.project}
                </h3>
                <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.58] text-ivory-muted">
                  {entry.line}
                </p>
                <span className="label-micro mt-5 inline-flex items-center gap-2 text-ivory-muted transition-colors duration-500 group-hover:text-gold">
                  Read the memo
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="label-micro mt-4 hidden text-ivory-faint md:block" aria-hidden>
        Scroll laterally —
      </p>
    </div>
  );
}
