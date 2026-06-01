import { HomeHero } from "@/components/HomeHero";
import { ProofBar } from "@/components/ProofBar";
import { ProjectCard } from "@/components/ProjectCard";
import { NoteRow } from "@/components/NoteRow";
import { Reveal } from "@/components/Reveal";
import { SectionHead, ButtonLink, ArrowLink, Label } from "@/components/ui";
import { featuredProjects, notes } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HomeHero />
      <ProofBar />

      {/* Intro statement */}
      <section className="shell py-24 md:py-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-3">
            <Label bronze>Approach</Label>
          </div>
          <div className="md:col-span-9">
            <Reveal>
              <p className="max-w-[20ch] font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-obsidian">
                I build software businesses from problem to MVP.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 grid max-w-3xl gap-5 text-[17px] leading-[1.7] text-charcoal md:grid-cols-2 md:gap-10">
                <p>
                  My work sits at the intersection of business, product, AI, and
                  execution. I care about practical problems: industries still
                  using spreadsheets, teams relying on memory, and markets where
                  simple software creates real leverage.
                </p>
                <p>
                  I do not just study entrepreneurship. I build, test, ship, and
                  learn from the market — then iterate until the thing actually
                  works.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="shell py-24 md:py-40">
        <Reveal>
          <SectionHead
            label="Selected Work / 2024–2026"
            title="Products, prototypes, and proof of execution."
            lede="A focused archive of SaaS products, hackathon builds, and experiments developed through fast validation, AI-assisted development, and founder-led execution."
          />
        </Reveal>

        <div className="mt-14 space-y-6 md:mt-20 md:space-y-8">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i === 0 ? 0 : 0.05}>
              <ProjectCard project={project} large={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center md:mt-16">
          <ArrowLink href="/work">View All Work</ArrowLink>
        </Reveal>
      </section>

      {/* About preview */}
      <section className="shell py-24 md:py-40">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <Label bronze>About</Label>
              <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.06] tracking-[-0.02em] text-obsidian">
                Building from constraint, speed, and execution.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1}>
              <div className="space-y-5 text-[17px] leading-[1.7] text-charcoal">
                <p>
                  I started in business early through e-commerce, copywriting,
                  agency work, and startup experiments. Some worked. Some failed.
                  Each one taught a different part of the game: sales,
                  positioning, product, distribution, and execution.
                </p>
                <p>
                  Today I focus on building practical software products using
                  AI-assisted development, no-code tools, code, and fast
                  validation loops — moving from a painful problem to a first
                  version that real users can react to.
                </p>
              </div>
              <div className="mt-8">
                <ArrowLink href="/about">Read More</ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark statement section */}
      <section className="bg-graphite text-softivory">
        <div className="shell py-28 md:py-44">
          <Reveal>
            <Label bronze>On Building</Label>
            <blockquote className="mt-8 max-w-[18ch] font-serif text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] tracking-[-0.03em]">
              A working MVP teaches more than a perfect pitch deck.
            </blockquote>
            <p className="mt-10 max-w-[560px] text-[17px] leading-[1.7] text-softivory/70">
              Speed matters, but direction matters more. I would rather ship a
              focused, imperfect product and let the market correct it than
              polish a pitch for a problem nobody has confirmed is real.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Writing preview */}
      <section className="shell py-24 md:py-40">
        <Reveal>
          <SectionHead
            label="Field Notes"
            title="Notes from the process."
            lede="Short writing on SaaS, AI-assisted building, product validation, hackathons, and execution."
          />
        </Reveal>
        <div className="mt-12 md:mt-16">
          {notes.slice(0, 3).map((note) => (
            <NoteRow key={note.slug} note={note} />
          ))}
          <div className="border-t border-hairline" />
        </div>
        <Reveal className="mt-12">
          <ArrowLink href="/notes">Read All Notes</ArrowLink>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-hairline">
        <div className="shell py-28 md:py-44">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] tracking-[-0.03em] text-obsidian">
                Building something practical?
              </h2>
              <p className="mt-7 max-w-[560px] text-[18px] leading-[1.65] text-charcoal">
                I&rsquo;m interested in startups, SaaS, AI, product strategy, and
                ambitious early-stage projects.
              </p>
              <div className="mt-10">
                <ButtonLink href="/contact">Contact</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
