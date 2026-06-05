import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { isScreenshotVisual, ProjectVisual } from "@/components/ProjectVisual";
import { ArrowLink, Label } from "@/components/ui";
import { caseStudies, getCaseStudy } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.project} | Case Study`,
    description: c.subtitle,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const i = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(i + 1) % caseStudies.length];

  const caption = `${study.project} / ${
    study.meta.find((m) => m.label === "Status" || m.label === "Result")
      ?.value ?? "Case Study"
  }`;

  return (
    <article>
      <PageHeader
        label={`Case Study / ${study.index}`}
        title={study.title}
        subtitle={study.subtitle}
      />

      {/* Metadata row */}
      <section className="shell">
        <Reveal>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-5">
            {study.meta.map((m) => (
              <div key={m.label} className="bg-ivory px-5 py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal/60">
                  {m.label}
                </dt>
                <dd className="mt-2 font-serif text-[18px] leading-tight text-obsidian">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        {study.links?.length ? (
          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-6">
              {study.links.map((link) => (
                <ArrowLink key={link.href} href={link.href} external>
                  {link.label}
                </ArrowLink>
              ))}
            </div>
          </Reveal>
        ) : null}
      </section>

      {/* Main visual */}
      <section className="shell py-16 md:py-24">
        <Reveal>
          <figure>
            {isScreenshotVisual(study.visual) ? (
              <ProjectVisual visual={study.visual} className="block w-full" />
            ) : (
              <div className="relative aspect-16/10 overflow-hidden rounded-[6px] border border-hairline bg-paper p-3 sm:p-5 md:aspect-16/8">
                <div className="relative h-full w-full overflow-hidden rounded-[3px]">
                  <ProjectVisual
                    visual={study.visual}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            )}
            <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
              {caption}
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <CaseStudyBody sections={study.sections} pullQuote={study.pullQuote} />

      {study.eventPhoto ? (
        <section className="shell pb-16 md:pb-24">
          <Reveal>
            <figure>
              <div className="overflow-hidden rounded-[3px] border border-hairline bg-paper">
                <Image
                  src={study.eventPhoto.src}
                  alt={study.eventPhoto.alt}
                  width={study.eventPhoto.width}
                  height={study.eventPhoto.height}
                  className="block h-auto w-full"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 960px"
                />
              </div>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
                {study.eventPhoto.caption}
              </figcaption>
            </figure>
          </Reveal>
        </section>
      ) : null}

      {/* Next case study */}
      <section className="border-t border-hairline">
        <div className="shell py-16 md:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Label bronze>Next Case Study</Label>
              <Link
                href={`/case-studies/${next.slug}`}
                className="group mt-4 block"
              >
                <span className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-obsidian transition-transform duration-300 ease-luxe group-hover:translate-x-2">
                  {next.project}{" "}
                  <span className="text-bronze">→</span>
                </span>
              </Link>
            </div>
            <ArrowLink href="/contact">Contact</ArrowLink>
          </div>
        </div>
      </section>
    </article>
  );
}
