import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, Label } from "@/components/ui";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A collection of products, prototypes, hackathon builds, and startup experiments by Riyad Scally.",
};

export default function WorkPage() {
  const flagship = projects.filter((p) => p.featured);
  const experiments = projects.filter((p) => !p.featured);

  return (
    <>
      <PageHeader
        label="Projects / 2024–2026"
        title="A working archive of what I build."
        subtitle="Products, prototypes, hackathon builds, and startup experiments — developed through fast validation, AI-assisted development, and founder-led execution."
      />

      <section className="shell pb-24 md:pb-32">
        <div className="space-y-6 md:space-y-8">
          {flagship.map((project, i) => (
            <Reveal key={project.slug} delay={i === 0 ? 0 : 0.05}>
              <ProjectCard project={project} large={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell border-t border-hairline py-20 md:py-28">
        <Reveal>
          <Label bronze>Other Experiments</Label>
          <h2 className="mt-5 max-w-[20ch] font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.06] tracking-[-0.02em] text-obsidian">
            Smaller bets and working concepts.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {experiments.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline">
        <div className="shell py-24 md:py-36">
          <Reveal>
            <h2 className="max-w-[16ch] font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] tracking-[-0.03em] text-obsidian">
              Want the deeper breakdowns?
            </h2>
            <p className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-charcoal">
              The case studies cover the problem, insight, build, and lessons
              behind selected projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/case-studies">Read Case Studies</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
