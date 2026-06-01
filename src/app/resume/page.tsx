import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { PrintButton } from "@/components/PrintButton";
import { ButtonLink, Label } from "@/components/ui";
import { resume, type TimelineEntry } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Founder, builder, and Babson College student focused on SaaS, AI-assisted development, business strategy, and startup execution.",
};

function Timeline({
  label,
  entries,
}: {
  label: string;
  entries: TimelineEntry[];
}) {
  return (
    <div className="grid gap-8 border-t border-hairline pt-10 md:grid-cols-12 md:gap-12 md:pt-12">
      <div className="md:col-span-3">
        <Label bronze>{label}</Label>
      </div>
      <div className="md:col-span-9">
        <div className="space-y-10">
          {entries.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.05}>
              <div className="grid gap-2 md:grid-cols-[140px_1fr] md:gap-8">
                <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-charcoal/70">
                  {entry.period}
                </div>
                <div className="relative md:border-l md:border-hairline md:pl-8">
                  <span className="absolute -left-[5px] top-2 hidden h-2 w-2 rounded-full border border-bronze bg-ivory md:block" />
                  <h3 className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.1] tracking-[-0.01em] text-obsidian">
                    {entry.title}
                  </h3>
                  <div className="mt-1 font-mono text-[12px] uppercase tracking-[0.1em] text-bronze">
                    {entry.org}
                  </div>
                  <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-charcoal">
                    {entry.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <header className="shell pb-12 pt-36 md:pb-16 md:pt-48">
        <Reveal>
          <Label bronze>Dossier</Label>
          <h1 className="mt-5 font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.035em] text-obsidian">
            Resume
          </h1>
          <p className="mt-7 max-w-[640px] text-[18px] leading-[1.6] text-charcoal">
            Founder, builder, and Babson College student focused on SaaS,
            AI-assisted development, business strategy, and startup execution.
          </p>
          <div className="mt-9 flex flex-wrap gap-4 print:hidden">
            <PrintButton />
            <ButtonLink href="/contact" variant="secondary">
              Contact
            </ButtonLink>
          </div>
        </Reveal>
      </header>

      <section className="shell space-y-16 py-12 md:space-y-24 md:py-20">
        <Timeline label="Education" entries={resume.education} />
        <Timeline label="Founder Work" entries={resume.founderWork} />
        <Timeline label="Hackathons" entries={resume.hackathons} />

        {/* Skills */}
        <div className="grid gap-8 border-t border-hairline pt-10 md:grid-cols-12 md:gap-12 md:pt-12">
          <div className="md:col-span-3">
            <Label bronze>Skills</Label>
          </div>
          <div className="md:col-span-9">
            <Reveal>
              <div className="flex flex-wrap gap-x-3 gap-y-3">
                {resume.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-hairline px-4 py-2 font-mono text-[12px] tracking-wide text-charcoal transition-colors duration-300 hover:border-bronze hover:text-obsidian"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="shell border-t border-hairline py-16 md:py-24">
        <Reveal>
          <Label bronze>Recognition</Label>
          <h2 className="mt-5 max-w-[18ch] font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.02em] text-obsidian">
            Selected achievements and honors.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline md:mt-16 md:grid-cols-2">
          {resume.recognition.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.05}>
              <div className="h-full bg-paper p-7 md:p-9">
                <h3 className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.01em] text-obsidian">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.1em] text-charcoal/60">
                  {item.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-hairline print:hidden">
        <div className="shell py-24 md:py-36">
          <Reveal>
            <h2 className="max-w-[16ch] font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] tracking-[-0.03em] text-obsidian">
              Want the long-form version?
            </h2>
            <p className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-charcoal">
              The about page covers the path, the principles, and the direction
              behind the work.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/about">Read About</ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                View Work
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
