import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { Label } from "@/components/ui";
import { contact, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "For startups, SaaS, AI, product strategy, early-stage projects, and serious collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <header className="shell pb-12 pt-36 md:pb-16 md:pt-48">
        <Reveal>
          <Label bronze>Contact</Label>
          <h1 className="mt-5 font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.035em] text-obsidian">
            Contact
          </h1>
          <p className="mt-7 max-w-[640px] text-[18px] leading-[1.6] text-charcoal">
            For startups, SaaS, AI, product strategy, early-stage projects, and
            serious collaboration.
          </p>
        </Reveal>
      </header>

      <section className="shell pb-28 md:pb-40">
        <div className="grid gap-16 border-t border-hairline pt-12 md:grid-cols-12 md:gap-12 md:pt-16">
          {/* Left: statement + links */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="max-w-[34ch] font-serif text-[clamp(1.4rem,2.6vw,1.9rem)] leading-[1.25] tracking-[-0.01em] text-obsidian">
                If you&rsquo;re building something practical, I&rsquo;d like to
                hear about it.
              </p>

              <div className="mt-10">
                <div className="label-mono mb-3 text-charcoal/60">Email</div>
                <CopyEmail email={contact.email} />
              </div>

              <div className="mt-10">
                <div className="label-mono mb-4 text-charcoal/60">Elsewhere</div>
                <ul className="space-y-3">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-3"
                      >
                        <span className="link-underline text-[16px] text-obsidian">
                          {s.label}
                        </span>
                        <span className="text-bronze opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
