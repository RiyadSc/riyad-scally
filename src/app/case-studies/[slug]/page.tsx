import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { AssetFrame } from "@/components/AssetFrame";
import { MemoSideIndex } from "@/components/MemoSideIndex";
import { ArrowLink } from "@/components/ui";
import { ContactCTA } from "@/components/ContactCTA";
import {
  caseStudies,
  getCaseStudy,
  getAdjacentCaseStudy,
} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.project} — Memo`,
    description: study.subtitle,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = getAdjacentCaseStudy(slug);
  const indexItems = study.sections.map((s, i) => ({
    id: `section-${String(i + 1).padStart(2, "0")}`,
    label: s.label,
    n: String(i + 1).padStart(2, "0"),
  }));
  const midpoint = Math.ceil(study.sections.length / 2);

  return (
    <article>
      {/* Memo header */}
      <header className="shell pb-14 pt-32 md:pb-20 md:pt-44">
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="label-micro text-gold">
              Case Study / {study.index}
            </span>
            <span aria-hidden className="hidden h-px w-10 self-center bg-line-strong md:block" />
            <span className="label-micro text-ivory-faint">
              {study.project}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <h1 className="mt-9 max-w-[18ch] font-script italic text-[clamp(2.8rem,7.5vw,6.5rem)] leading-none tracking-[-0.02em] text-ivory">
            {study.title}
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-7 max-w-[58ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1.05rem]">
            {study.subtitle}
          </p>
        </Reveal>

        {/* Metadata strip */}
        <Reveal delay={0.4}>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-line py-7 sm:grid-cols-3 lg:grid-cols-5">
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt className="label-micro text-ivory-faint">{m.label}</dt>
                <dd className="label-micro mt-2 text-ivory">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {study.links?.length ? (
          <Reveal delay={0.5}>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
              {study.links.map((l) => (
                <ArrowLink key={l.href} href={l.href} external>
                  {l.label}
                </ArrowLink>
              ))}
            </div>
          </Reveal>
        ) : null}
      </header>

      {/* Hero plate */}
      {study.hero ? (
        <div className="shell pb-20 md:pb-28">
          <Reveal y={30}>
            <AssetFrame
              src={study.hero.src}
              alt={study.hero.alt}
              width={study.hero.width}
              height={study.hero.height}
              sizes="(max-width: 768px) 100vw, 92vw"
              priority
              caption={`${study.project} / Fig. 01`}
            />
          </Reveal>
        </div>
      ) : null}

      {/* Memo body */}
      <div className="shell grid gap-14 pb-24 md:grid-cols-12 md:pb-32">
        <div className="md:col-span-3">
          <MemoSideIndex items={indexItems} />
        </div>

        <div className="md:col-span-8 md:col-start-5">
          {study.sections.map((section, i) => (
            <div key={section.label}>
              <section
                id={indexItems[i].id}
                className="scroll-mt-28 border-t border-line py-12 md:py-16"
                aria-label={section.label}
              >
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <span
                      aria-hidden
                      className="block font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em] text-ivory-faint/50"
                    >
                      {indexItems[i].n}
                    </span>
                    <p className="label-micro mt-3 text-gold">{section.label}</p>
                  </div>
                  <div className="md:col-span-9">
                    <Reveal>
                      <h2 className="max-w-[26ch] font-display text-[clamp(1.7rem,3.2vw,2.6rem)] italic leading-[1.08] tracking-[-0.02em] text-ivory">
                        {section.heading}
                      </h2>
                      <div className="mt-6 max-w-[62ch] space-y-5">
                        {section.body.map((p, j) => (
                          <p
                            key={j}
                            className="text-[15px] leading-[1.7] text-ivory-muted md:text-[1.02rem]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>

              {/* Pull quote at the midpoint */}
              {i === midpoint - 1 ? (
                <Reveal>
                  <figure className="relative border-t border-line py-14 md:py-20">
                    <span
                      aria-hidden
                      className="absolute -top-2 left-0 font-display text-[6rem] leading-none text-gold/25 md:text-[8rem]"
                    >
                      “
                    </span>
                    <blockquote className="relative pl-10 md:pl-16">
                      <p className="max-w-[24ch] font-display text-[clamp(1.7rem,3.6vw,3rem)] italic leading-[1.12] tracking-[-0.015em] text-ivory">
                        {study.pullQuote}
                      </p>
                    </blockquote>
                    <figcaption className="label-micro mt-6 pl-10 text-ivory-faint md:pl-16">
                      {study.project} / Field note
                    </figcaption>
                  </figure>
                </Reveal>
              ) : null}

              {/* Event photo before the final section */}
              {study.eventPhoto && i === study.sections.length - 2 ? (
                <Reveal>
                  <div className="border-t border-line py-12 md:py-16">
                    <AssetFrame
                      src={study.eventPhoto.src}
                      alt={study.eventPhoto.alt}
                      width={study.eventPhoto.width}
                      height={study.eventPhoto.height}
                      sizes="(max-width: 768px) 100vw, 60vw"
                      caption={study.eventPhoto.caption}
                    />
                  </div>
                </Reveal>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* Next memo */}
      <div className="shell pb-10">
        <Hairline strong />
        <Reveal>
          <Link href={`/case-studies/${next.slug}`} className="group block py-14 md:py-20">
            <span className="label-micro text-ivory-faint">
              Next memo / {next.index}
            </span>
            <span className="mt-5 block max-w-[20ch] font-display text-[clamp(2.2rem,6vw,4.8rem)] italic leading-[1.0] tracking-[-0.03em] text-ivory transition-all duration-500 ease-editorial group-hover:translate-x-3 group-hover:text-gold">
              {next.project}
              <span
                aria-hidden
                className="ml-4 inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-2"
              >
                →
              </span>
            </span>
            <span className="mt-4 block max-w-[52ch] text-[15px] leading-[1.6] text-ivory-muted">
              {next.subtitle}
            </span>
          </Link>
        </Reveal>
      </div>

      <ContactCTA index="003" />
    </article>
  );
}
