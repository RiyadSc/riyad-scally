"use client";

import type { CaseStudy } from "@/lib/content";
import { AnimatedAssetFrame } from "@/components/AnimatedAssetFrame";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/ui";

/** Cinematic flagship feature for the homepage (IronStamp). */
export function FeatureCaseStudy({ study }: { study: CaseStudy }) {
  return (
    <div>
      <div className="grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-8">
          <AnimatedText
            as="h2"
            scriptSafe
            className="font-script italic leading-none tracking-[-0.02em] text-ivory"
            lineClassName="text-[clamp(3.8rem,13vw,11rem)]"
            lines={[<span key="t">Ironstamp</span>]}
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-[30ch] font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.15] tracking-[-0.015em] text-ivory">
              From spreadsheet pain to <em className="text-gold">SaaS MVP</em>.
            </p>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1rem]">
              Certification tracking in small HVAC teams is manual, fragile,
              and easy to forget. IronStamp centralizes credentials, license
              expirations, SMS and email reminders, document storage, and
              one-click inspection-ready PDF reports.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="md:col-span-3 md:col-start-10">
          <dl className="space-y-5 border-l border-line pl-6">
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt className="label-micro text-ivory-faint">{m.label}</dt>
                <dd className="label-micro mt-1.5 text-ivory">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {study.hero ? (
        <div className="mt-14 md:mt-20">
          <Reveal y={34}>
            <AnimatedAssetFrame
              src={study.hero.src}
              alt={study.hero.alt}
              width={study.hero.width}
              height={study.hero.height}
              caption="IronStamp / Compliance Radar — Active MVP · Fig. 01"
            />
          </Reveal>
        </div>
      ) : null}

      <Reveal delay={0.1} className="mt-12">
        <ButtonLink href={`/case-studies/${study.slug}`}>
          Read the Case Study
        </ButtonLink>
      </Reveal>
    </div>
  );
}
