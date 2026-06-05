import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { Label } from "@/components/ui";

export function PageHeader({
  label,
  title,
  subtitle,
  children,
}: {
  label?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="shell pb-12 pt-36 md:pb-20 md:pt-48">
      <Reveal>
        {label ? <Label bronze>{label}</Label> : null}
        <h1 className="mt-5 max-w-[18ch] font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-obsidian">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-7 max-w-[640px] text-[18px] leading-[1.6] text-charcoal">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </Reveal>
    </header>
  );
}
