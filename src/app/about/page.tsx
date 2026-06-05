import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Portrait } from "@/components/Portrait";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ButtonLink, Label } from "@/components/ui";
import { principles } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Riyad Scally — entrepreneur and builder focused on AI, SaaS, and consumer health technology. Babson College student, 2x hackathon winner, building adaptive nutrition systems.",
};

const focus = [
  "Practical SaaS products",
  "AI-assisted development",
  "Startup validation",
  "Business strategy",
  "Product positioning",
  "Automation",
  "Overlooked industries",
  "Founder-led sales",
  "Rapid prototyping",
  "Adaptive systems",
  "Systems of work",
  "Machine learning",
  "Consumer health",
  "Biometrics",
  "Data science",
  "Data analysis",
  "Data visualization",
];

const narrative = [
  {
    label: "Origin",
    heading: "I started with business, not theory.",
    body: [
      "My path has not been linear. I started with business experiments early: e-commerce, copywriting, agency work, and different startup ideas. Some made money. Some failed. Each one helped me understand another part of the founder skill stack.",
      "Sales taught me that nobody cares about an idea unless it solves a real problem. Failed projects taught me that execution matters more than motivation.",
    ],
  },
  {
    label: "Building",
    heading: "Now I build for practical leverage.",
    body: [
      "I build products because I care about practical leverage: problems where software can remove friction, replace manual work, and help people operate with more clarity.",
      "Hackathons taught me how fast a product can move when the deadline is real. AI taught me that a solo founder can build faster than ever, but only with clear thinking, correct prioritization, and closeness to the market.",
    ],
  },
  {
    label: "Direction",
    heading: "The goal is to be an operator, not an idea person.",
    body: [
      "Today my focus is simple: build useful products, validate them with real users, and keep improving my ability to turn problems into companies.",
      "Good products start with painful problems. Speed matters, but direction matters more. Distribution is not optional. And the best founders are not just idea people; they are operators.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <header className="shell pb-16 pt-36 md:pb-24 md:pt-48">
        <div className="grid items-end gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <Label bronze>About</Label>
              <h1 className="mt-5 font-serif text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-obsidian">
                I build practical software and learn through execution.
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.12}>
              <Portrait
                src="/Rs.png"
                alt="Riyad Scally"
                caption="Riyad Scally / Founder, Building adaptive nutrition systems"
              />
            </Reveal>
          </div>
        </div>
      </header>

      {/* Lede */}
      <section className="shell pb-8 md:pb-12">
        <Reveal>
          <p className="max-w-[760px] text-[clamp(1.25rem,2.4vw,1.7rem)] font-serif leading-[1.3] tracking-[-0.01em] text-obsidian">
            Entrepreneur and builder focused on AI, SaaS, and consumer health.
            Babson student building adaptive nutrition systems. 2x hackathon
            winner and operator in Boston&rsquo;s startup ecosystem.
          </p>
        </Reveal>
      </section>

      {/* Narrative */}
      <section className="shell py-12 md:py-20">
        <div className="space-y-16 md:space-y-24">
          {narrative.map((n) => (
            <Reveal key={n.label}>
              <div className="grid gap-8 border-t border-hairline pt-10 md:grid-cols-12 md:gap-12 md:pt-12">
                <div className="md:col-span-4">
                  <Label bronze>{n.label}</Label>
                  <h2 className="mt-4 max-w-[14ch] font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.1] tracking-[-0.02em] text-obsidian">
                    {n.heading}
                  </h2>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <div className="space-y-5 text-[17px] leading-[1.75] text-charcoal">
                    {n.body.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Proof images */}
      <section className="shell py-12 md:py-20">
        <Reveal>
          <Label bronze>Proof</Label>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          <Reveal>
            <figure>
              <ProjectVisual visual="ironstamp" className="block w-full" />
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
                IronStamp Dashboard / Active MVP
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <figure>
              <ProjectVisual visual="atlas" className="block w-full" />
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
                Harvard x EasyA / 1st Place No-Code Track
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="shell py-16 md:py-28">
        <Reveal>
          <Label bronze>Operating Principles</Label>
          <h2 className="mt-5 max-w-[16ch] font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] tracking-[-0.02em] text-obsidian">
            How I decide what to build and how to build it.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline md:mt-16 md:grid-cols-2">
          {principles.map((p, i) => (
            <div
              key={p.n}
              className={`bg-paper p-7 md:p-10 ${
                i === principles.length - 1 && principles.length % 2 !== 0
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <span className="font-mono text-[12px] tracking-widest text-bronze">
                {p.n}
              </span>
              <h3 className="mt-4 font-serif text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.12] tracking-[-0.01em] text-obsidian">
                {p.title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.65] text-charcoal">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Focus */}
      <section className="shell border-t border-hairline py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Label bronze>What I&rsquo;m Focused On</Label>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={0.08}>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {focus.map((f) => (
                  <span
                    key={f}
                    className="font-serif text-[clamp(1.15rem,2vw,1.6rem)] leading-tight tracking-[-0.01em] text-obsidian"
                  >
                    {f}
                    <span className="ml-8 text-bronze/50">/</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-hairline">
        <div className="shell py-24 md:py-36">
          <Reveal>
            <h2 className="max-w-[16ch] font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] tracking-[-0.03em] text-obsidian">
              The clearest proof is the work.
            </h2>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="/work">View Selected Work</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
