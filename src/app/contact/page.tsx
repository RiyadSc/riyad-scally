import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker } from "@/components/ui";
import { CopyEmail } from "@/components/CopyEmail";
import { ContactForm } from "@/components/ContactForm";
import { MonogramSeal } from "@/components/MonogramSeal";
import { contact, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "For startups, SaaS, AI, product strategy, early-stage projects, and serious collaboration.",
};

export default function ContactPage() {
  return (
    <>
      {/* Final-page masthead */}
      <header className="relative overflow-hidden">
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div className="shell relative pb-16 pt-32 md:pb-24 md:pt-44">
          <Reveal>
            <SectionMarker label="Correspondence" index="001" />
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="mt-8 font-script italic leading-[1.02] tracking-[-0.02em] text-ivory">
              <span className="block text-[clamp(3.2rem,10vw,9rem)]">Building something</span>
              <span className="block text-[clamp(3.2rem,10vw,9rem)]">
                <em className="text-gold">practical?</em>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1.05rem]">
              For startups, SaaS, AI, product strategy, early-stage projects,
              and serious collaboration. If you&rsquo;re building something
              practical, I&rsquo;d like to hear about it.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="shell pb-28 md:pb-40">
        <Hairline strong />
        <div className="grid gap-16 pt-12 md:grid-cols-12 md:gap-10 md:pt-16">
          {/* Email-first column */}
          <div className="md:col-span-6">
            <Reveal>
              <p className="label-micro mb-5 text-ivory-faint">
                Write directly — click to copy
              </p>
              <CopyEmail email={contact.email} variant="display" />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-16">
                <p className="label-micro mb-5 text-ivory-faint">Elsewhere</p>
                <ul className="space-y-3.5">
                  {socials
                    .filter((s) => s.id !== "email")
                    .map((s) => (
                      <li key={s.id}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[36px] items-center gap-2.5 font-display text-[1.35rem] tracking-[-0.01em] text-ivory transition-colors duration-400 hover:text-gold"
                        >
                          <span className="link-underline">{s.label}</span>
                          <span
                            aria-hidden
                            className="label-micro inline-block text-ivory-faint transition-transform duration-500 ease-editorial group-hover:translate-x-1"
                          >
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-16 hidden text-ivory-faint md:block">
                <MonogramSeal size={110} />
              </div>
            </Reveal>
          </div>

          {/* Optional short message */}
          <div className="md:col-span-5 md:col-start-8">
            <Reveal delay={0.15}>
              <p className="label-micro mb-8 text-ivory-faint">
                Or leave a short message
              </p>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing line — last page of the issue */}
      <section className="border-t border-line">
        <div className="shell flex flex-col items-start gap-4 py-14 md:flex-row md:items-center md:justify-between">
          <p className="label-micro text-ivory-faint">
            End of issue / 2024—2026
          </p>
          <p className="font-display text-[1.3rem] italic tracking-[-0.01em] text-ivory-muted">
            Built by a founder who ships.
          </p>
        </div>
      </section>
    </>
  );
}
