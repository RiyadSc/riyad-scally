import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Hairline } from "@/components/Hairline";
import { SectionMarker } from "@/components/ui";
import { NoteIndexRow } from "@/components/NoteIndexRow";
import { ContactCTA } from "@/components/ContactCTA";
import { notes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Field Notes",
  description:
    "Short writing on SaaS, AI-assisted building, distribution, spreadsheets, and the difference between hackathons and startups.",
};

export default function NotesPage() {
  return (
    <>
      <header className="shell pb-14 pt-32 md:pb-20 md:pt-44">
        <Reveal>
          <SectionMarker label="Archive" index="001" />
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="mt-8 font-script italic leading-[1.02] tracking-[-0.02em] text-ivory">
            <span className="block text-[clamp(3.4rem,12vw,9.5rem)]">Field</span>
            <span className="block text-[clamp(3.4rem,12vw,9.5rem)] md:pl-[0.5em]">
              Notes<span className="text-gold">.</span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-[48ch] font-display text-[clamp(1.3rem,2.2vw,1.8rem)] leading-[1.25] tracking-[-0.01em] text-ivory">
            Short writing <em className="text-gold">clarified while building</em>,
            not theorized from the outside.
          </p>
        </Reveal>
      </header>

      <section className="shell pb-28 md:pb-40" aria-label="All notes">
        <Hairline strong />
        {notes.map((n, i) => (
          <Reveal key={n.slug} delay={Math.min(i * 0.05, 0.2)} y={18}>
            <NoteIndexRow note={n} />
          </Reveal>
        ))}
      </section>

      <ContactCTA index="002" />
    </>
  );
}
