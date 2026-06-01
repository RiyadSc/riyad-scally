import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Detailed breakdowns of selected projects: the problem, insight, build process, result, and lessons learned.",
};

function metaValue(
  meta: { label: string; value: string }[],
  label: string
) {
  return meta.find((m) => m.label === label)?.value ?? "";
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        label="Case Studies"
        title="Founder memos on selected work."
        subtitle="Detailed breakdowns of selected projects: the problem, insight, build process, result, and lessons learned."
      />

      <section className="shell pb-28 md:pb-40">
        <div className="border-b border-hairline">
          {caseStudies.map((c) => (
            <Reveal key={c.slug}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group block border-t border-hairline py-8 transition-colors duration-300 hover:bg-paper md:py-10"
              >
                <div className="grid items-baseline gap-4 md:grid-cols-[auto_1fr_auto] md:gap-10">
                  <span className="font-mono text-[13px] tracking-[0.1em] text-charcoal/50">
                    {c.index}
                  </span>

                  <div>
                    <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.02em] text-obsidian transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                      {c.project}
                    </h2>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.55] text-charcoal">
                      {c.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal/70">
                        {metaValue(c.meta, "Category")}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-hairline" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-bronze">
                        {metaValue(c.meta, "Status") ||
                          metaValue(c.meta, "Result")}
                      </span>
                    </div>
                  </div>

                  <span className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-obsidian">
                    Read
                    <span className="text-bronze transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
