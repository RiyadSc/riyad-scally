import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { ArrowLink, Label } from "@/components/ui";
import { notes, getNote, getAdjacentNotes } from "@/lib/content";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.dek };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const { prev, next } = getAdjacentNotes(slug);

  return (
    <article>
      <header className="shell pb-12 pt-36 md:pb-16 md:pt-48">
        <Reveal>
          <div className="mx-auto max-w-[720px]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Label bronze>{note.category}</Label>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-charcoal/60">
                {note.date}
              </span>
              <span className="h-1 w-1 rounded-full bg-hairline" />
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-charcoal/60">
                {note.readingTime}
              </span>
            </div>
            <h1 className="mt-6 font-serif text-[clamp(2.25rem,5.5vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-obsidian">
              {note.title}
            </h1>
            <p className="mt-6 font-serif text-[clamp(1.2rem,2.2vw,1.6rem)] italic leading-[1.3] text-charcoal">
              {note.dek}
            </p>
          </div>
        </Reveal>
      </header>

      <section className="shell pb-20 md:pb-28">
        <div className="mx-auto max-w-[720px] border-t border-hairline pt-10 md:pt-12">
          <Reveal>
            <div className="space-y-7">
              {note.body.map((block, i) => {
                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={i}
                      className="my-4 border-l-2 border-bronze py-2 pl-7 md:my-8 md:pl-9"
                    >
                      <p className="max-w-[24ch] font-serif text-[clamp(1.5rem,3vw,2.25rem)] italic leading-[1.16] tracking-[-0.02em] text-obsidian">
                        {block.text}
                      </p>
                    </blockquote>
                  );
                }
                if (block.type === "h") {
                  return (
                    <h2
                      key={i}
                      className="pt-4 font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12] tracking-[-0.01em] text-obsidian"
                    >
                      {block.text}
                    </h2>
                  );
                }
                return (
                  <p
                    key={i}
                    className="text-[18px] leading-[1.8] text-charcoal"
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Prev / Next + Contact */}
      <section className="border-t border-hairline">
        <div className="shell py-14 md:py-20">
          <div className="mx-auto max-w-[720px]">
            <div className="grid gap-px overflow-hidden rounded-[4px] border border-hairline bg-hairline sm:grid-cols-2">
              <NoteNav
                note={prev}
                direction="Previous"
                fallbackHref="/notes"
                fallbackLabel="All Notes"
              />
              <NoteNav
                note={next}
                direction="Next"
                fallbackHref="/contact"
                fallbackLabel="Contact"
                align="right"
              />
            </div>
            <div className="mt-10 flex items-center justify-between">
              <ArrowLink href="/notes">All Notes</ArrowLink>
              <ArrowLink href="/contact">Contact</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

function NoteNav({
  note,
  direction,
  fallbackHref,
  fallbackLabel,
  align = "left",
}: {
  note: { slug: string; title: string } | null;
  direction: "Previous" | "Next";
  fallbackHref: string;
  fallbackLabel: string;
  align?: "left" | "right";
}) {
  const href = note ? `/notes/${note.slug}` : fallbackHref;
  const title = note ? note.title : fallbackLabel;
  return (
    <Link
      href={href}
      className={`group bg-paper p-7 transition-colors duration-300 hover:bg-ivory md:p-9 ${
        align === "right" ? "sm:text-right" : ""
      }`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
        {direction}
      </span>
      <h3 className="mt-3 font-serif text-[clamp(1.3rem,2.2vw,1.7rem)] leading-[1.12] tracking-[-0.01em] text-obsidian">
        {title}
      </h3>
    </Link>
  );
}
