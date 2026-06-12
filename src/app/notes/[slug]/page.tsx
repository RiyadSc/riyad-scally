import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedText } from "@/components/AnimatedText";
import { Reveal } from "@/components/Reveal";
import { notes, getNote, getAdjacentNotes } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.dek };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const { prev, next } = getAdjacentNotes(slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.dek,
    author: { "@type": "Person", name: "Riyad Scally" },
    datePublished: note.date,
  };

  return (
    <div className="theme-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <article className="shell pb-24 pt-32 md:pb-32 md:pt-44">
        {/* Masthead */}
        <header className="mx-auto max-w-[760px]">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line-strong pb-5">
              <span className="label-micro text-gold">
                Field Note / {note.category}
              </span>
              <span className="label-micro text-ivory-muted">
                {note.date} — {note.readingTime}
              </span>
            </div>
          </Reveal>

          <AnimatedText
            as="h1"
            delay={0.12}
            className="mt-10 font-display leading-[1.02] tracking-[-0.025em]"
            lineClassName="text-[clamp(2.2rem,6vw,4.4rem)]"
            lines={[<span key="t">{note.title}</span>]}
          />

          <Reveal delay={0.28}>
            <p className="mt-7 font-display text-[clamp(1.2rem,2.2vw,1.55rem)] italic leading-[1.3] text-ivory-muted">
              {note.dek}
            </p>
          </Reveal>
        </header>

        {/* Essay body */}
        <Reveal delay={0.36}>
          <div className="mx-auto mt-14 max-w-[680px] space-y-7">
            {note.body.map((block, i) => {
              if (block.type === "quote") {
                return (
                  <figure
                    key={i}
                    className="relative my-12 border-y border-line py-10"
                  >
                    <span
                      aria-hidden
                      className="absolute -top-5 left-0 font-display text-[5rem] leading-none text-gold/30"
                    >
                      “
                    </span>
                    <blockquote className="pl-9 md:pl-12">
                      <p className="font-display text-[clamp(1.5rem,3vw,2.1rem)] italic leading-[1.18] tracking-[-0.01em]">
                        {block.text}
                      </p>
                    </blockquote>
                  </figure>
                );
              }
              if (block.type === "h") {
                return (
                  <h2
                    key={i}
                    className="pt-4 font-display text-[1.6rem] leading-[1.15] tracking-[-0.015em]"
                  >
                    {block.text}
                  </h2>
                );
              }
              return (
                <p key={i} className="text-[1.05rem] leading-[1.78] text-ivory-muted first:first-letter:float-left first:first-letter:mr-3 first:first-letter:font-display first:first-letter:text-[3.4em] first:first-letter:leading-[0.82]">
                  {block.text}
                </p>
              );
            })}
          </div>
        </Reveal>

        {/* Signature */}
        <Reveal>
          <div className="mx-auto mt-16 max-w-[680px] border-t border-line pt-8">
            <p className="font-display text-[1.5rem] italic tracking-[-0.01em]">
              Riyad Scally
            </p>
            <p className="label-micro mt-2 text-ivory-muted">
              Founder / Builder / Babson College
            </p>
          </div>
        </Reveal>

        {/* Prev / next */}
        <Reveal>
          <nav
            aria-label="More notes"
            className="mx-auto mt-20 grid max-w-[760px] gap-6 border-t border-line-strong pt-10 sm:grid-cols-2"
          >
            {prev ? (
              <Link href={`/notes/${prev.slug}`} className="group block min-h-[44px]">
                <span className="label-micro text-ivory-muted">← Previous</span>
                <span className="mt-2 block font-display text-[1.25rem] leading-[1.15] tracking-[-0.01em] transition-colors duration-400 group-hover:text-gold">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
            {next ? (
              <Link
                href={`/notes/${next.slug}`}
                className="group block min-h-[44px] sm:text-right"
              >
                <span className="label-micro text-ivory-muted">Next →</span>
                <span className="mt-2 block font-display text-[1.25rem] leading-[1.15] tracking-[-0.01em] transition-colors duration-400 group-hover:text-gold">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        </Reveal>
      </article>
    </div>
  );
}
