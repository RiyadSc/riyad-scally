import Image from "next/image";
import { HeroCover } from "@/components/HeroCover";
import { InstitutionLogos } from "@/components/InstitutionLogos";
import { ProjectIndex } from "@/components/ProjectIndex";
import { FeatureCaseStudy } from "@/components/FeatureCaseStudy";
import { HackathonArchive } from "@/components/HackathonArchive";
import { PrinciplesList } from "@/components/PrinciplesList";
import { NoteIndexRow } from "@/components/NoteIndexRow";
import { ContactCTA } from "@/components/ContactCTA";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker, ArrowLink, ButtonLink } from "@/components/ui";
import { projects, notes, getCaseStudy } from "@/lib/content";

export default function HomePage() {
  const ironstamp = getCaseStudy("ironstamp")!;

  return (
    <>
      {/* 01 — Cover */}
      <HeroCover />

      {/* Institution logos marquee */}
      <InstitutionLogos />

      {/* 02 — Founder thesis */}
      <section className="shell py-28 md:py-40" aria-labelledby="thesis">
        <Hairline strong />
        <div className="grid gap-12 pt-14 md:grid-cols-12 md:pt-20">
          <Reveal className="md:col-span-3">
            <SectionMarker label="Approach" index="002" />
            <p className="label-micro mt-8 hidden leading-[1.9] text-ivory-faint md:block">
              Business / Product
              <br />
              AI / Execution
            </p>
          </Reveal>
          <div className="md:col-span-9">
            <AnimatedText
              as="h2"
              className="font-display italic leading-[1.0] tracking-[-0.03em] text-ivory"
              lineClassName="text-[clamp(2.4rem,5.6vw,5rem)]"
              lines={[
                <span key="1" id="thesis">
                  I build software businesses
                </span>,
                <span key="2">
                  from <em className="text-gold">problem</em> to{" "}
                  <em className="text-gold">MVP</em>.
                </span>,
              ]}
            />
            <Reveal delay={0.25}>
              <p className="mt-10 max-w-[520px] text-[15px] leading-[1.65] text-ivory-muted md:text-[1rem]">
                My work sits at the intersection of business, product, AI, and
                execution. I care about practical problems: industries still
                using spreadsheets, teams relying on memory, and markets where
                simple software creates real leverage.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — Selected proof index */}
      <section className="shell pb-28 md:pb-40" aria-labelledby="proof">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 md:pb-14">
            <div>
              <SectionMarker label="Selected Proof" index="003" />
              <h2
                id="proof"
                className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4rem)] italic leading-[1.02] tracking-[-0.025em] text-ivory"
              >
                The work is the résumé.
              </h2>
            </div>
            <ArrowLink href="/work">Full Index</ArrowLink>
          </div>
        </Reveal>
        <ProjectIndex projects={projects} />
      </section>

      {/* 04 — Featured case study */}
      <section
        className="border-y border-line bg-ink-soft"
        aria-labelledby="feature"
      >
        <div className="shell py-28 md:py-40">
          <Reveal>
            <SectionMarker label="Flagship" index="004" className="mb-12 md:mb-16" />
          </Reveal>
          <h2 id="feature" className="sr-only">
            Featured case study: IronStamp
          </h2>
          <FeatureCaseStudy study={ironstamp} />
        </div>
      </section>

      {/* 05 — Shipping archive (blue plate) */}
      <section className="theme-blue" aria-labelledby="archive">
        <div className="shell py-28 md:py-36">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 pb-12 md:pb-16">
              <div>
                <SectionMarker label="Shipping Archive" index="005" />
                <h2
                  id="archive"
                  className="mt-6 max-w-[22ch] font-display text-[clamp(2.2rem,4.6vw,4rem)] italic leading-[1.02] tracking-[-0.025em]"
                >
                  Built under real deadlines.
                </h2>
              </div>
              <p className="label-micro max-w-[26ch] leading-[1.8] text-blue-muted">
                Hackathons / 2024—2025
                <br />
                Speed, range, and execution
              </p>
            </div>
          </Reveal>
          <HackathonArchive />
        </div>
      </section>

      {/* 06 — Operating principles */}
      <section className="shell py-28 md:py-40" aria-labelledby="principles">
        <Reveal>
          <SectionMarker label="Operating Principles" index="006" />
          <h2
            id="principles"
            className="mt-6 max-w-[24ch] pb-12 font-display text-[clamp(2.2rem,4.6vw,4rem)] italic leading-[1.02] tracking-[-0.025em] text-ivory md:pb-16"
          >
            How I decide what to build.
          </h2>
        </Reveal>
        <PrinciplesList />
      </section>

      {/* 07 — Field notes */}
      <section className="shell pb-28 md:pb-40" aria-labelledby="notes">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8 md:pb-10">
            <div>
              <SectionMarker label="Field Notes" index="007" />
              <h2
                id="notes"
                className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4rem)] italic leading-[1.02] tracking-[-0.025em] text-ivory"
              >
                Short writing, clarified while building.
              </h2>
            </div>
            <ArrowLink href="/notes">All Notes</ArrowLink>
          </div>
        </Reveal>
        <Hairline strong />
        <div>
          {notes.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * 0.06} y={18}>
              <NoteIndexRow note={n} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 08 — About preview */}
      <section
        className="border-y border-line bg-ink-soft"
        aria-labelledby="about"
      >
        <div className="shell grid items-center gap-14 py-28 md:grid-cols-12 md:py-36">
          <div className="md:col-span-7">
            <Reveal>
              <SectionMarker label="Profile" index="008" />
            </Reveal>
            <AnimatedText
              as="h2"
              delay={0.1}
              className="mt-8 font-display italic leading-[1.02] tracking-[-0.03em] text-ivory"
              lineClassName="text-[clamp(2.2rem,5vw,4.4rem)]"
              lines={[
                <span key="1" id="about">
                  I build practical software
                </span>,
                <span key="2">
                  and learn through <em className="text-gold">execution</em>.
                </span>,
              ]}
            />
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.65] text-ivory-muted md:text-[1rem]">
                Entrepreneur and builder focused on AI, SaaS, and consumer
                health. Babson student building adaptive nutrition systems. 2x
                hackathon winner and operator in Boston&rsquo;s startup
                ecosystem.
              </p>
              <div className="mt-10">
                <ArrowLink href="/about">Read the Profile</ArrowLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9">
            <figure>
              <div className="border border-gold/35 p-1.5">
                <Image
                  src="/Rs.png"
                  alt="Portrait of Riyad Scally"
                  width={800}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="block h-auto w-full grayscale-[20%]"
                />
              </div>
              <figcaption className="label-micro mt-3 flex justify-between text-ivory-faint">
                <span>Riyad Scally</span>
                <span>Founder / Babson College</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 09 — Contact */}
      <ContactCTA index="009" />
    </>
  );
}
