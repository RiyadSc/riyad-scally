import Image from "next/image";
import type { Project } from "@/lib/content";

type VisualKey = Project["visual"];

const SCREENSHOT_DIMS = {
  "/image.png": { width: 2880, height: 1366 },
  "/ATLAS.png": { width: 2880, height: 1344 },
  "/BHCC.png": { width: 2820, height: 1346 },
} as const;

export function isScreenshotVisual(
  visual: VisualKey
): visual is "ironstamp" | "atlas" | "transfer" {
  return (
    visual === "ironstamp" || visual === "atlas" || visual === "transfer"
  );
}

function ScreenshotVisual({ src, alt }: { src: string; alt: string }) {
  const { width, height } = SCREENSHOT_DIMS[src as keyof typeof SCREENSHOT_DIMS];

  return (
    <div className="overflow-hidden rounded-[3px] border border-hairline bg-paper">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="block h-auto w-full"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
      />
    </div>
  );
}

function ConsensusVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[3px] border border-white/10 bg-graphite text-softivory">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #f8fafc 0, #f8fafc 1px, transparent 1px, transparent 28px)",
        }}
      />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="label-mono text-bronze">Crona</span>
          <span className="font-mono text-[10px] tracking-wide text-softivory/55">
            Consensus2025
          </span>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-softivory/50">
            Micro-access
          </div>
          <div className="mt-1 font-serif text-3xl leading-none">$0.05</div>
          <div className="mt-2 font-mono text-[10px] tracking-wide text-softivory/50">
            Article unlocked on Stellar
          </div>
        </div>
        <div className="rounded-[3px] border border-white/10 bg-white/3 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* passkey / fingerprint motif */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                {[7, 10, 13].map((r, i) => (
                  <path
                    key={i}
                    d={`M${12 - r} 12 a${r} ${r} 0 0 1 ${r * 2} 0`}
                    stroke="#F5C542"
                    strokeWidth="1.25"
                    opacity={0.9 - i * 0.2}
                  />
                ))}
                <circle cx="12" cy="12" r="1.4" fill="#F5C542" />
              </svg>
              <div>
                <div className="text-[12px]">Passkey verified</div>
                <div className="font-mono text-[9px] tracking-wide text-softivory/50">
                  Wallet funded · Stellar testnet
                </div>
              </div>
            </div>
            <span className="font-mono text-[10px] tracking-wide text-bronze">
              Confirmed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FomoHouseVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[3px] border border-hairline bg-paper p-5">
      <div className="flex items-baseline justify-between">
        <span className="label-mono text-bronze">Live Rooms</span>
        <span className="font-mono text-[10px] tracking-wide text-charcoal/60">
          on air
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {[
          { t: "$NVDA", l: "Earnings reaction", n: "214 live" },
          { t: "$BTC", l: "Macro & flows", n: "168 live" },
          { t: "$TSLA", l: "Delivery numbers", n: "97 live" },
        ].map((r, i) => (
          <div
            key={r.t}
            className="flex items-center justify-between rounded-[2px] border border-hairline bg-ivory/50 px-3 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] font-medium text-obsidian">
                {r.t}
              </span>
              {/* waveform */}
              <span className="flex items-end gap-0.5">
                {[6, 11, 7, 13, 9, 5, 12].map((h, j) => (
                  <span
                    key={j}
                    className={`w-0.5 rounded-full ${i === 0 ? "bg-bronze" : "bg-charcoal/40"}`}
                    style={{ height: `${h}px` }}
                  />
                ))}
              </span>
            </div>
            <span className="hidden text-[11px] text-charcoal sm:block">{r.l}</span>
            <span className="font-mono text-[10px] tracking-wide text-charcoal/60">
              {r.n}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClockaVisual() {
  const blocks = [
    { t: "09:00", l: "Deep work — IronStamp", w: "100%", accent: true },
    { t: "11:30", l: "Customer calls", w: "70%", accent: false },
    { t: "14:00", l: "Build / ship", w: "88%", accent: false },
    { t: "16:30", l: "Review & plan", w: "52%", accent: false },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[3px] border border-hairline bg-paper p-5">
      <div className="flex items-baseline justify-between">
        <span className="label-mono text-bronze">Today, adaptive</span>
        <span className="font-mono text-[10px] tracking-wide text-charcoal/60">
          re-planned 2m ago
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {blocks.map((b) => (
          <div key={b.t} className="flex items-center gap-3">
            <span className="w-10 shrink-0 font-mono text-[10px] tracking-wide text-charcoal/60">
              {b.t}
            </span>
            <div className="flex-1">
              <div
                className={`flex h-7 items-center rounded-[2px] px-2.5 text-[11px] ${
                  b.accent
                    ? "bg-obsidian text-ivory"
                    : "border border-hairline bg-ivory/50 text-obsidian"
                }`}
                style={{ width: b.w }}
              >
                <span className="truncate">{b.l}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  className,
}: {
  visual: VisualKey;
  className?: string;
}) {
  const map: Record<VisualKey, React.ReactNode> = {
    ironstamp: (
      <ScreenshotVisual
        src="/image.png"
        alt="IronStamp Compliance Radar dashboard"
      />
    ),
    atlas: (
      <ScreenshotVisual
        src="/ATLAS.png"
        alt="ATLAS travel passport landing page"
      />
    ),
    transfer: (
      <ScreenshotVisual
        src="/BHCC.png"
        alt="Honors-to-Elite Transfer Fellowship landing page"
      />
    ),
    consensus: <ConsensusVisual />,
    fomohouse: <FomoHouseVisual />,
    clocka: <ClockaVisual />,
  };
  return <div className={className}>{map[visual]}</div>;
}
