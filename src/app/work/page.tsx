import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker, ArrowLink } from "@/components/ui";
import { ContactCTA } from "@/components/ContactCTA";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work Index",
  description:
    "Products, prototypes, hackathon builds, and startup experiments, developed through fast validation, AI-assisted development, and founder-led execution.",
};

export default function WorkPage() {
  return (
    <>
      <header className="shell pb-16 pt-32 md:pb-24 md:pt-44">
        <Reveal>
          <SectionMarker label="Catalog" index="001" />
        </Reveal>
        <AnimatedText
          as="h1"
          delay={0.1}
          scriptSafe
          className="mt-8 font-script italic leading-none tracking-[-0.02em] text-ivory"
          lineClassName="text-[clamp(3.4rem,12vw,10rem)]"
          lines={[
            <span key="1">Work Index</span>,
            <span key="2" className="text-ivory-muted">
              2024<span className="text-gold">—</span>2026
            </span>,
          ]}
        />
        <Reveal delay={0.35}>
          <p className="mt-10 max-w-[34ch] font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.18] tracking-[-0.015em] text-ivory">
            A working archive of <em className="text-gold">what I build</em>.
          </p>
          <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1rem]">
            Products, prototypes, hackathon builds, and startup experiments,
            developed through fast validation, AI-assisted development, and
            founder-led execution.
          </p>
        </Reveal>
      </header>

      <section className="shell pb-28 md:pb-40" aria-label="Project records">
        <Hairline strong />
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={Math.min(i * 0.05, 0.2)} y={24}>
            <article className="grid gap-x-10 gap-y-6 border-b border-line py-12 md:grid-cols-12 md:py-16">
              {/* Record marker */}
              <div className="flex items-baseline justify-between md:col-span-2 md:block">
                <span className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.03em] text-ivory-faint">
                  {p.number}
                </span>
                <p className="label-micro text-gold md:mt-4">{p.status}</p>
                <p className="label-micro text-ivory-faint md:mt-2">{p.year}</p>
              </div>

              {/* Body */}
              <div className="md:col-span-6">
                <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] italic leading-[0.98] tracking-[-0.02em] text-ivory">
                  {p.title}
                </h2>
                <p className="mt-4 font-display text-[1.2rem] italic leading-snug text-gold md:text-[1.35rem]">
                  {p.oneLiner}
                </p>
                <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.62] text-ivory-muted">
                  {p.description}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-5 md:grid-cols-3">
                  <div>
                    <dt className="label-micro text-ivory-faint">Field</dt>
                    <dd className="label-micro mt-1.5 text-ivory">{p.field}</dd>
                  </div>
                  <div>
                    <dt className="label-micro text-ivory-faint">Role</dt>
                    <dd className="label-micro mt-1.5 text-ivory">{p.role}</dd>
                  </div>
                  <div>
                    <dt className="label-micro text-ivory-faint">Result</dt>
                    <dd className="label-micro mt-1.5 text-ivory">{p.result}</dd>
                  </div>
                </dl>

                <p className="label-micro mt-7 text-ivory-faint">
                  {p.tags.join(" / ")}
                </p>

                <div className="mt-8 flex flex-wrap gap-8">
                  {p.caseStudy ? (
                    <ArrowLink href={`/case-studies/${p.caseStudy}`}>
                      Read the Memo
                    </ArrowLink>
                  ) : null}
                  {p.href ? (
                    <ArrowLink href={p.href} external>
                      Visit Project
                    </ArrowLink>
                  ) : null}
                </div>
              </div>

              {/* Plate */}
              <div className="md:col-span-4">
                {p.image ? (
                  <Link
                    href={p.caseStudy ? `/case-studies/${p.caseStudy}` : p.href ?? "#"}
                    aria-label={`${p.title} — open`}
                    className="group block"
                  >
                    <div className="overflow-hidden border border-line transition-colors duration-700 group-hover:border-gold/50">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        width={p.image.width}
                        height={p.image.height}
                        sizes="(max-width: 768px) 100vw, 32vw"
                        className="block h-auto w-full transition-transform duration-1000 ease-editorial group-hover:scale-[1.025]"
                      />
                    </div>
                  </Link>
                ) : (
                  <div
                    aria-hidden
                    className="relative hidden aspect-[16/10] items-center justify-center overflow-hidden border border-line bg-ink-soft md:flex"
                  >
                    <span className="font-display text-[3rem] uppercase tracking-[0.2em] text-ivory-faint/40">
                      {p.shortTitle}
                    </span>
                    <span className="label-micro absolute bottom-3 left-3 text-ivory-faint">
                      No plate / {p.number}
                    </span>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <ContactCTA index="002" />
    </>
  );
}
