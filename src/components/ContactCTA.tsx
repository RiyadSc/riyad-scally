import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowLink } from "@/components/ui";
import { contact } from "@/lib/site";

/** Final full-screen editorial contact plate. */
export function ContactCTA({ index = "009" }: { index?: string }) {
  return (
    <section className="relative flex min-h-[88svh] flex-col justify-center overflow-hidden">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div className="shell relative py-24">
        <Reveal>
          <p className="label-micro text-gold">Correspondence / {index}</p>
        </Reveal>

        <AnimatedText
          as="h2"
          delay={0.1}
          scriptSafe
          className="mt-9 font-script italic leading-none tracking-[-0.02em] text-ivory"
          lineClassName="text-[clamp(3.2rem,9vw,8rem)]"
          lines={[
            <span key="1">Building something</span>,
            <span key="2">
              <em className="text-gold">practical?</em>
            </span>,
          ]}
        />

        <Reveal delay={0.3}>
          <p className="mt-9 max-w-[52ch] text-[15px] leading-[1.62] text-ivory-muted md:text-[1.05rem]">
            For startups, SaaS, AI, product strategy, early-stage projects, and
            serious collaboration.
          </p>
        </Reveal>

        <Reveal delay={0.4} className="mt-14">
          <p className="label-micro mb-4 text-ivory-faint">
            Write directly — click to copy
          </p>
          <CopyEmail email={contact.email} variant="display" />
        </Reveal>

        <Reveal delay={0.5} className="mt-16">
          <ArrowLink href="/contact">Or send a short message</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
