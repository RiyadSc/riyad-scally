"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav, contact } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EASE } from "@/lib/motion";

const links = [{ label: "Index", href: "/", index: "00" }, ...nav];

export function EditorialNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll while the overlay menu is open. */
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* Close the menu on route change. */
  useEffect(() => {
    close();
  }, [pathname, close]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <>
      <a
        href="#content"
        className="label-micro fixed left-4 top-4 z-[120] -translate-y-24 border border-line-strong bg-ink px-4 py-3 text-ivory transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,backdrop-filter] duration-700 ${
          scrolled && !open
            ? "border-b border-line bg-ink/82 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
          <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          <Link
            href="/"
            className="font-script italic text-[2.2rem] leading-none text-ivory transition-colors duration-400 hover:text-gold"
            aria-label="Riyad Scally — home"
          >
            RS
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            <ul className="flex items-center gap-9">
              {links.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative block py-2 label-micro transition-all duration-400 ease-editorial hover:-translate-y-0.5 ${
                      isActive(item.href)
                        ? "text-ivory"
                        : "text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    {isActive(item.href) && (
                      <span
                        aria-hidden
                        className="absolute -left-3 top-1/2 h-[3px] w-[3px] -translate-y-1/2 rounded-full bg-gold"
                      />
                    )}
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="editorial-menu"
              className="label-micro flex min-h-[44px] items-center gap-2 text-ivory md:hidden"
            >
              {open ? "Close" : "Menu"}
              <span className="text-ivory-faint">/ {String(nav.length).padStart(2, "0")}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial menu (mobile) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="editorial-menu"
            initial={
              reduced
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[95] flex flex-col bg-ink md:hidden"
          >
            <div className="shell flex h-16 shrink-0 items-center justify-between" aria-hidden>
              <span className="font-script italic text-[2.2rem] leading-none text-ivory">RS</span>
            </div>

            <nav aria-label="Menu" className="shell flex flex-1 flex-col justify-center">
              <p className="label-micro mb-10 text-ivory-faint">
                Menu / {String(nav.length).padStart(2, "0")}
              </p>
              <ul className="space-y-2">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                      animate={reduced ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.18 + i * 0.07,
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        className={`group flex min-h-[52px] items-baseline gap-5 ${
                          isActive(item.href) ? "text-gold" : "text-ivory"
                        }`}
                      >
                        <span className="label-micro w-6 text-ivory-faint">
                          {item.index}
                        </span>
                        <span className="font-display text-[clamp(2.6rem,10vw,3.6rem)] leading-[1.05] tracking-[-0.03em] transition-colors duration-400 group-hover:text-gold">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="shell flex shrink-0 items-end justify-between pb-8"
            >
              <div>
                <p className="label-micro text-ivory-faint">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 block font-mono text-[13px] text-ivory-muted"
                >
                  {contact.email}
                </a>
              </div>
              <p className="label-micro text-right text-ivory-faint">
                Boston / Startups
                <br />
                AI / SaaS / Execution
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
