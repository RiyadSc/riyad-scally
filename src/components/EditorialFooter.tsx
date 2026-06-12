import Link from "next/link";
import { nav, contact, socials, site } from "@/lib/site";
import { MonogramSeal } from "@/components/MonogramSeal";

export function EditorialFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        {/* Colophon */}
        <div className="md:col-span-5">
          <MonogramSeal size={92} className="text-ivory-muted" />
          <p className="mt-8 max-w-[34ch] font-display text-[1.45rem] leading-[1.25] tracking-[-0.015em] text-ivory">
            Practical software, built from painful problems and founder-led
            execution.
          </p>
        </div>

        {/* Index */}
        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="label-micro mb-6 text-ivory-faint">Index</p>
          <ul className="space-y-3.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline label-micro inline-block py-1 text-ivory-muted transition-colors duration-400 hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Elsewhere */}
        <div className="md:col-span-3 md:col-start-10">
          <p className="label-micro mb-6 text-ivory-faint">Elsewhere</p>
          <ul className="space-y-3.5">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target={s.id === "email" ? undefined : "_blank"}
                  rel={s.id === "email" ? undefined : "noopener noreferrer"}
                  className="link-underline label-micro inline-block py-1 text-ivory-muted transition-colors duration-400 hover:text-ivory"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label-micro mt-8 text-ivory-faint">
            {contact.email}
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
          <p className="label-micro text-ivory-faint">
            © 2026 {site.name} / All rights reserved
          </p>
          <p className="label-micro text-ivory-faint">
            42.3601° N / 71.0589° W — Boston
          </p>
          <p className="label-micro text-gold">Built by a founder who ships</p>
        </div>
      </div>
    </footer>
  );
}
