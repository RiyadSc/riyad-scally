"use client";

import { useId } from "react";

type Props = {
  size?: number;
  className?: string;
  rotate?: boolean;
};

/** Thin-line circular RS seal with text running around the ring. */
export function MonogramSeal({ size = 88, className, rotate = true }: Props) {
  const uid = useId().replace(/:/g, "");
  const topPath = `seal-top-${uid}`;
  const bottomPath = `seal-bottom-${uid}`;

  return (
    <span
      className={`relative inline-flex items-center justify-center ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={rotate ? "seal-rotate" : undefined}
        fill="none"
      >
        <circle cx="50" cy="50" r="48.5" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />
        <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
        <defs>
          <path id={topPath} d="M 14,50 A 36,36 0 0,1 86,50" />
          <path id={bottomPath} d="M 86,50 A 36,36 0 0,1 14,50" />
        </defs>
        <text
          fontSize="5.9"
          letterSpacing="1.6"
          fill="currentColor"
          opacity="0.78"
          style={{
            fontFamily: "var(--font-plex-mono), ui-monospace, 'SFMono-Regular', monospace",
            textTransform: "uppercase",
          }}
        >
          <textPath href={`#${topPath}`} startOffset="50%" textAnchor="middle">
            Founder · Builder
          </textPath>
        </text>
        <text
          fontSize="5.9"
          letterSpacing="1.6"
          fill="currentColor"
          opacity="0.78"
          style={{
            fontFamily: "var(--font-plex-mono), ui-monospace, 'SFMono-Regular', monospace",
            textTransform: "uppercase",
          }}
        >
          <textPath href={`#${bottomPath}`} startOffset="50%" textAnchor="middle">
            Riyad Scally · Babson
          </textPath>
        </text>
      </svg>
      <span
        className="font-script italic absolute left-1/2 top-1/2 leading-none"
        style={{
          fontSize: size * 0.26,
          transform: "translate(-70%, -50%)",
        }}
      >
        RS
      </span>
    </span>
  );
}
