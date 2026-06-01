"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { nav, site, contact, socials } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-b border-hairline bg-ivory/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="shell flex h-[72px] items-center justify-between md:h-[80px]">
          <Link
            href="/"
            className="font-serif text-[19px] tracking-[-0.01em] text-obsidian transition-opacity hover:opacity-70"
          >
            {site.name}
          </Link>

          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group relative font-sans text-[13px] tracking-[0.02em] transition-colors duration-300 ${
                    isActive(item.href)
                      ? "text-obsidian"
                      : "text-charcoal hover:text-obsidian"
                  }`}
                >
                  <span className="link-underline">{item.label}</span>
                  {isActive(item.href) ? (
                    <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-bronze" />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={toggleTheme}
              className="hidden rounded-full border border-hairline px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal transition-colors duration-300 hover:border-bronze hover:text-obsidian md:inline-flex"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="font-mono text-[12px] uppercase tracking-[0.16em] text-obsidian md:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ivory md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="flex flex-1 flex-col justify-center px-6 pt-20">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: EASE,
                      delay: 0.08 + i * 0.06,
                    }}
                  >
                    <Link
                      href={item.href}
                      className="block py-2 font-serif text-[40px] leading-tight tracking-[-0.02em] text-obsidian"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="border-t border-hairline px-6 py-7">
              <button
                type="button"
                onClick={toggleTheme}
                className="mb-5 rounded-full border border-hairline px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal transition-colors duration-300 hover:border-bronze hover:text-obsidian"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                aria-pressed={theme === "dark"}
              >
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
              <a
                href={`mailto:${contact.email}`}
                className="font-mono text-[13px] tracking-wide text-charcoal"
              >
                {contact.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[12px] uppercase tracking-[0.12em] text-charcoal"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
