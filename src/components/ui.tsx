import Link from "next/link";
import { MagneticButton } from "@/components/MagneticButton";

/* ------------------------------------------------------------------
   Shared editorial primitives (server-safe)
   ------------------------------------------------------------------ */

export function Micro({
  children,
  className,
  gold = false,
}: {
  children: React.ReactNode;
  className?: string;
  gold?: boolean;
}) {
  return (
    <span
      className={`label-micro block ${
        gold ? "text-gold" : "text-ivory-muted"
      } ${className ?? ""}`}
    >
      {children}
    </span>
  );
}

/** Left-margin section marker, e.g. "Approach / 002". */
export function SectionMarker({
  label,
  index,
  className,
}: {
  label: string;
  index: string;
  className?: string;
}) {
  return (
    <div className={`flex items-baseline gap-3 ${className ?? ""}`}>
      <span className="label-micro text-gold">{label}</span>
      <span className="h-px w-8 self-center bg-line-strong" aria-hidden />
      <span className="label-micro text-ivory-faint">{index}</span>
    </div>
  );
}

/** Primary editorial button: ivory plate on dark ground. */
export function ButtonLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls =
    "group inline-flex min-h-[44px] items-center gap-3 border border-line-strong bg-ivory px-7 py-3.5 label-micro !text-ink transition-colors duration-500 hover:bg-gold hover:border-gold";

  const arrow = (
    <span
      aria-hidden
      className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
    >
      →
    </span>
  );

  return (
    <MagneticButton>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
          {arrow}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {children}
          {arrow}
        </Link>
      )}
    </MagneticButton>
  );
}

/** Secondary link: micro label with drawn underline and shifting arrow. */
export function ArrowLink({
  href,
  children,
  external = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex min-h-[44px] items-center gap-2.5 label-micro text-ivory transition-colors duration-400 hover:text-gold ${className ?? ""}`;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <span
        aria-hidden
        className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
