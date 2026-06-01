import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { NoteRow } from "@/components/NoteRow";
import { Reveal } from "@/components/Reveal";
import { notes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Field Notes",
  description:
    "Notes on SaaS, AI-assisted building, product validation, hackathons, business strategy, and execution.",
};

export default function NotesPage() {
  return (
    <>
      <PageHeader
        label="Field Notes"
        title="Notes from the process."
        subtitle="Writing on SaaS, AI-assisted building, product validation, hackathons, business strategy, and execution — clarified while building, not theorized from the outside."
      />

      <section className="shell pb-28 md:pb-40">
        <div className="border-b border-hairline">
          {notes.map((note) => (
            <Reveal key={note.slug}>
              <NoteRow note={note} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
