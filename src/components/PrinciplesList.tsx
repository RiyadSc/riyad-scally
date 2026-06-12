import { principles } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

/** Numbered operating principles with hover-revealed italic pull lines. */
export function PrinciplesList() {
  return (
    <ol>
      {principles.map((p, i) => (
        <Reveal key={p.n} delay={i * 0.05} y={20}>
          <li className="group border-b border-line first:border-t">
            <div className="grid gap-x-8 gap-y-3 py-9 transition-colors duration-700 md:grid-cols-12 md:items-baseline md:py-11">
              <span
                aria-hidden
                className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none tracking-[-0.03em] text-ivory-faint/60 transition-colors duration-700 group-hover:text-gold md:col-span-2"
              >
                {p.n}
              </span>
              <div className="md:col-span-6">
                <h3 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] italic leading-[1.02] tracking-[-0.02em] text-ivory-muted transition-colors duration-700 group-hover:text-ivory">
                  {p.title}
                </h3>
                {/* Italic pull line: static on touch layouts, revealed on hover/focus on desktop */}
                <div className="md:grid md:grid-rows-[0fr] md:opacity-0 md:transition-all md:duration-700 md:ease-editorial md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-within:grid-rows-[1fr] md:group-focus-within:opacity-100">
                  <div className="md:overflow-hidden">
                    <p className="mt-4 font-display text-[1.15rem] italic leading-snug text-gold md:mt-5 md:text-[1.3rem]">
                      “{p.quote}”
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-[15px] leading-[1.6] text-ivory-muted md:col-span-4 md:text-right md:text-[0.95rem]">
                {p.body}
              </p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
