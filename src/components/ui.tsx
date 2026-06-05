import Link from "next/link";
import type { ReactNode } from "react";

function cx(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* Mono section / status label */
export function Label({
  children,
  bronze = false,
  className,
}: {
  children: ReactNode;
  bronze?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "label-mono",
        bronze ? "text-bronze" : "text-charcoal",
        className
      )}
    >
      {children}
    </span>
  );
}

/* Quiet bordered tag */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] tracking-wide text-charcoal transition-colors duration-300 ease-luxe hover:border-bronze hover:text-obsidian">
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-3 rounded-[2px] px-5 py-3.5 text-[13px] font-medium tracking-[0.02em] transition-all duration-300 ease-luxe active:scale-[0.985] will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-graphite text-softivory hover:bg-graphite-soft hover:text-softivory hover:-translate-y-0.5 dark:bg-bronze dark:text-graphite dark:hover:bg-bronze-deep dark:hover:text-graphite"
      : "border border-graphite text-graphite hover:bg-graphite hover:text-softivory hover:-translate-y-0.5 dark:border-bronze dark:bg-transparent dark:text-bronze dark:hover:border-bronze-deep dark:hover:bg-transparent dark:hover:text-bronze-deep";

  const inner = (
    <>
      <span>{children}</span>
      <span className="inline-block translate-x-0 transition-transform duration-300 ease-luxe group-hover:translate-x-1">
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cx(base, styles, className)}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cx(base, styles, className)}>
      {inner}
    </Link>
  );
}

/* Inline text link with arrow that moves on hover */
export function ArrowLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = cx(
    "group inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-obsidian",
    className
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <span className="transition-transform duration-300 ease-luxe group-hover:translate-x-1 text-bronze">
        →
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/* Section header block: mono label + serif heading + optional lede */
export function SectionHead({
  label,
  title,
  lede,
  className,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl", className)}>
      <Label bronze>{label}</Label>
      <h2 className="mt-5 text-balance font-serif text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.04] tracking-[-0.02em] text-obsidian">
        {title}
      </h2>
      {lede ? (
        <p className="mt-6 max-w-[640px] text-[17px] leading-[1.65] text-charcoal">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
