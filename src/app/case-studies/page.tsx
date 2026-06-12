import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker } from "@/components/ui";
import { ContactCTA } from "@/components/ContactCTA";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Founder Memos",
  description:
    "Detailed breakdowns of selected projects: the problem, insight, build process, result, and lessons learned.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <header className="shell pb-16 pt-32 md:pb-24 md:pt-44">
        <Reveal>
          <SectionMarker label="Memoranda" index="001" />
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="mt-8 font-script italic leading-[1.02] tracking-[-0.02em] text-ivory">
            <span className="block text-[clamp(3rem,9vw,7.5rem)]">Founder memos</span>
            <span className="block text-[clamp(3rem,9vw,7.5rem)]">
              on <em className="text-gold">selected work</em>.
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1rem]">
            Detailed breakdowns of selected projects: the problem, insight,
            build process, result, and lessons learned.
          </p>
        </Reveal>
      </header>

      <section className="shell pb-28 md:pb-40" aria-label="Memo entries">
        <Hairline strong />
        {caseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={Math.min(i * 0.05, 0.2)} y={22}>
            <Link
              href={`/case-studies/${c.slug}`}
              className="group grid gap-x-10 gap-y-4 border-b border-line py-12 md:grid-cols-12 md:items-start md:py-14"
            >
              <div className="flex items-baseline gap-5 md:col-span-2 md:block">
                <span className="label-micro text-ivory-faint">
                  Memo / {c.index}
                </span>
                <span className="label-micro text-gold md:mt-3 md:block">
                  {c.project}
                </span>
              </div>

              <div className="md:col-span-8">
                <h2 className="max-w-[24ch] font-display text-[clamp(1.9rem,4vw,3.2rem)] italic leading-[1.04] tracking-[-0.02em] text-ivory transition-all duration-500 ease-editorial group-hover:translate-x-2 group-hover:text-gold">
                  {c.title}
                </h2>
                <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.6] text-ivory-muted">
                  {c.subtitle}
                </p>
                <p className="label-micro mt-6 text-ivory-faint">
                  {c.meta
                    .slice(1)
                    .map((m) => m.value)
                    .join(" / ")}
                </p>
              </div>

              <span className="label-micro flex items-center gap-2 text-ivory-faint transition-colors duration-500 group-hover:text-gold md:col-span-2 md:justify-end">
                Read the memo
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      <ContactCTA index="002" />
    </>
  );
}
