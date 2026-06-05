import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { nav, site, contact } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-serif text-2xl tracking-[-0.01em] text-obsidian"
            >
              {site.name}
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-charcoal">
              Founder, builder, and Babson College student. Building practical
              software from problem to MVP.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="link-underline mt-5 inline-block font-mono text-[13px] tracking-wide text-obsidian"
            >
              {contact.email}
            </a>
          </div>

          <div>
            <div className="label-mono text-bronze">Pages</div>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-[14px] text-charcoal transition-colors hover:text-obsidian"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label-mono text-bronze">Elsewhere</div>
            <SocialLinks className="mt-5 flex items-center gap-3" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/70">
            © {year} {site.name}. Built by a founder who ships.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/50">
            Babson College · {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
