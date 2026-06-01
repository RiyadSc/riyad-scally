"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="group inline-flex items-center gap-3 rounded-[2px] bg-graphite px-5 py-3.5 text-[13px] font-medium tracking-[0.02em] text-ivory transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-0.5 hover:bg-bronze hover:text-obsidian active:scale-[0.985]"
    >
      <span className="group-hover:hidden">Download Resume</span>
      <span className="hidden group-hover:inline">PDF / 1 page</span>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
        ↓
      </span>
    </button>
  );
}
