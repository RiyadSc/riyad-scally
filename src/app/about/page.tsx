import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker, ButtonLink } from "@/components/ui";
import { PrinciplesList } from "@/components/PrinciplesList";
import { AssetFrame } from "@/components/AssetFrame";
import { ContactCTA } from "@/components/ContactCTA";
import { aboutNarrative, aboutFocus } from "@/lib/content";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Riyad Scally — entrepreneur and builder focused on AI, SaaS, and consumer health technology. Babson College student, 2x hackathon winner, building adaptive nutrition systems.",
};

export default function AboutPage() {
  return (
    <>
      {/* Split editorial portrait header */}
      <header className="shell grid items-end gap-12 pb-16 pt-32 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-44">
        <div className="md:col-span-7">
          <Reveal>
            <SectionMarker label="Profile" index="001" />
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="mt-8 font-script italic leading-[1.02] tracking-[-0.02em] text-ivory">
              <span className="block text-[clamp(2.8rem,7vw,5.8rem)]">I build practical software</span>
              <span className="block text-[clamp(2.8rem,7vw,5.8rem)]">
                and learn through <em className="text-gold">execution</em>.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="mt-6 max-w-[54ch] font-display text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.3] tracking-[-0.01em] text-ivory-muted">
              Entrepreneur and builder focused on AI, SaaS, and consumer
              health. Babson student building adaptive nutrition systems. 2x
              hackathon winner and operator in Boston&rsquo;s startup
              ecosystem.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="md:col-span-4 md:col-start-9">
          <AssetFrame
            src="/Rs.png"
            alt="Portrait of Riyad Scally"
            width={800}
            height={800}
            sizes="(max-width: 768px) 100vw, 30vw"
            priority
            caption="Riyad Scally / Founder — Boston"
          />
        </Reveal>
      </header>

      {/* Biography fragments */}
      <section className="shell pb-24 md:pb-32" aria-label="Biography">
        <Hairline strong />
        {aboutNarrative.map((n, i) => (
          <Reveal key={n.label} delay={Math.min(i * 0.05, 0.15)}>
            <div className="grid gap-x-10 gap-y-5 border-b border-line py-12 md:grid-cols-12 md:py-16">
              <div className="md:col-span-3">
                <span
                  aria-hidden
                  className="block font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-[-0.03em] text-ivory-faint/55"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="label-micro mt-3 text-gold">{n.label}</p>
              </div>
              <div className="md:col-span-5">
                <h2 className="max-w-[18ch] font-display text-[clamp(1.7rem,3vw,2.5rem)] italic leading-[1.08] tracking-[-0.02em] text-ivory">
                  {n.heading}
                </h2>
              </div>
              <div className="space-y-5 md:col-span-4">
                {n.body.map((p, j) => (
                  <p key={j} className="text-[15px] leading-[1.68] text-ivory-muted">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Proof plates */}
      <section className="border-y border-line bg-ink-soft" aria-label="Proof">
        <div className="shell py-24 md:py-32">
          <Reveal>
            <SectionMarker label="Proof" index="002" className="mb-12" />
          </Reveal>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <AssetFrame
                src="/image.png"
                alt="IronStamp compliance dashboard showing certification alerts"
                width={2880}
                height={1366}
                sizes="(max-width: 768px) 100vw, 45vw"
                caption="IronStamp Dashboard / Active MVP"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <AssetFrame
                src="/EasyAharvard.jpeg"
                alt="Riyad Scally at the Harvard x EasyA hackathon beside the EasyA and Polkadot banner"
                width={1600}
                height={1200}
                sizes="(max-width: 768px) 100vw, 45vw"
                caption="Harvard x EasyA / 1st Place, No-Code Track"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating principles */}
      <section className="shell py-24 md:py-36" aria-labelledby="principles">
        <Reveal>
          <SectionMarker label="Operating Principles" index="003" />
          <h2
            id="principles"
            className="mt-6 max-w-[24ch] pb-12 font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.04] tracking-[-0.025em] text-ivory md:pb-16"
          >
            How I decide what to build, and how to build it.
          </h2>
        </Reveal>
        <PrinciplesList />
      </section>

      {/* Focus ledger */}
      <section className="shell pb-24 md:pb-36" aria-labelledby="focus">
        <Hairline strong />
        <div className="grid gap-10 pt-12 md:grid-cols-12 md:pt-16">
          <Reveal className="md:col-span-3">
            <SectionMarker label="Focus" index="004" />
            <h2 id="focus" className="sr-only">
              What I&rsquo;m focused on
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-9">
            <p className="font-display text-[clamp(1.3rem,2.6vw,2.1rem)] leading-[1.5] tracking-[-0.01em] text-ivory-muted">
              {aboutFocus.map((f, i) => (
                <span key={f}>
                  <span className="transition-colors duration-400 hover:text-gold">
                    {f}
                  </span>
                  {i < aboutFocus.length - 1 ? (
                    <span aria-hidden className="mx-4 text-gold/45">
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="shell pb-28 md:pb-40">
        <Reveal>
          <Hairline strong className="mb-14" />
          <p className="max-w-[18ch] font-display text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-[-0.03em] text-ivory">
            The clearest proof is <em className="text-gold">the work</em>.
          </p>
          <div className="mt-10">
            <ButtonLink href="/work">View Selected Work</ButtonLink>
          </div>
        </Reveal>
      </section>

      <ContactCTA index="005" />
    </>
  );
}
