import Link from "next/link";
import type { Note } from "@/lib/content";

/** One entry in the field-notes article index. */
export function NoteIndexRow({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group grid gap-x-8 gap-y-2 border-b border-line py-8 transition-colors duration-500 md:grid-cols-12 md:items-baseline md:py-9"
    >
      <span className="label-micro text-ivory-faint md:col-span-2">
        {note.date} / <span className="text-gold">{note.category}</span>
      </span>
      <span className="md:col-span-7">
        <span className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] italic leading-[1.08] tracking-[-0.015em] text-ivory transition-all duration-500 ease-editorial group-hover:translate-x-2 group-hover:text-gold inline-block">
          {note.title}
        </span>
        <span className="mt-2.5 block max-w-[58ch] text-[15px] leading-[1.55] text-ivory-muted">
          {note.dek}
        </span>
      </span>
      <span className="label-micro hidden text-ivory-faint md:col-span-2 md:block">
        {note.readingTime}
      </span>
      <span
        aria-hidden
        className="label-micro hidden text-right text-ivory-faint transition-colors duration-500 group-hover:text-gold md:col-span-1 md:block"
      >
        →
      </span>
    </Link>
  );
}
