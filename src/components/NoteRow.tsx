import Link from "next/link";
import type { Note } from "@/lib/content";

export function NoteRow({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group block border-t border-hairline py-7 transition-colors duration-300 hover:bg-paper md:py-9"
    >
      <div className="grid items-baseline gap-3 md:grid-cols-[200px_1fr_auto] md:gap-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal transition-colors duration-300 group-hover:text-bronze">
            {note.date}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal/50">
            {note.category}
          </span>
        </div>

        <div className="md:px-2">
          <h3 className="font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.1] tracking-[-0.01em] text-obsidian transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
            {note.title}
          </h3>
          <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.6] text-charcoal">
            {note.dek}
          </p>
        </div>

        <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal/60">
            {note.readingTime}
          </span>
          <span className="text-bronze opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:-translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
