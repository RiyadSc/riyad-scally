import { Stagger, StaggerItem } from "@/components/Reveal";

const items = [
  "Founder of IronStamp",
  "Babson College",
  "1st Place — Harvard x EasyA",
  "3rd Place — HackBHCC25",
  "Consensus2025",
  "React / Next.js / AI Coding",
];

export function ProofBar() {
  return (
    <section className="border-y border-hairline">
      <div className="shell">
        <Stagger
          className="grid grid-cols-2 gap-px bg-hairline md:grid-cols-3 lg:grid-cols-6"
          gap={0.06}
        >
          {items.map((item) => (
            <StaggerItem
              key={item}
              className="group bg-ivory px-1 py-7 transition-colors duration-300 sm:px-3 lg:px-2"
            >
              <span className="block h-px w-5 origin-left scale-x-0 bg-bronze transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              <span className="mt-3 block font-mono text-[11.5px] leading-snug tracking-[0.02em] text-charcoal transition-colors duration-300 group-hover:text-obsidian">
                {item}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
