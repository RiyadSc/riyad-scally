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

function ScreenshotVisual({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const { width, height } = SCREENSHOT_DIMS[src as keyof typeof SCREENSHOT_DIMS];

  return (
    <div className="overflow-hidden rounded-[3px] border border-hairline bg-paper">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="block h-auto w-full"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
      />
    </div>
  );
}

const SCREENSHOTS: Record<
  "ironstamp" | "atlas" | "transfer",
  { src: string; alt: string }
> = {
  ironstamp: {
    src: "/image.png",
    alt: "IronStamp Compliance Radar dashboard",
  },
  atlas: {
    src: "/ATLAS.png",
    alt: "ATLAS travel passport landing page",
  },
  transfer: {
    src: "/BHCC.png",
    alt: "Honors-to-Elite Transfer Fellowship landing page",
  },
};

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
            className="flex items-center gap-2 rounded-[2px] border border-hairline bg-ivory/50 px-3 py-2.5"
          >
            <div className="flex shrink-0 items-center gap-2">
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
            <span className="min-w-0 flex-1 truncate text-[11px] text-charcoal">{r.l}</span>
            <span className="shrink-0 font-mono text-[10px] tracking-wide text-charcoal/60">
              {r.n}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  className,
  priority = false,
}: {
  visual: VisualKey;
  className?: string;
  priority?: boolean;
}) {
  if (isScreenshotVisual(visual)) {
    const shot = SCREENSHOTS[visual];
    return (
      <div className={className}>
        <ScreenshotVisual src={shot.src} alt={shot.alt} priority={priority} />
      </div>
    );
  }

  const map: Record<Exclude<VisualKey, "ironstamp" | "atlas" | "transfer">, React.ReactNode> = {
    consensus: <ConsensusVisual />,
    fomohouse: <FomoHouseVisual />,
  };
  return <div className={className}>{map[visual]}</div>;
}
