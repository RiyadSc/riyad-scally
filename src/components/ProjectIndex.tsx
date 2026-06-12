"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import type { Project } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";

const COLS =
  "md:grid md:grid-cols-[3rem_8.5rem_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_4.5rem_5.5rem] md:items-baseline md:gap-5";

function rowHref(p: Project) {
  return p.caseStudy ? `/case-studies/${p.caseStudy}` : p.href ?? "/work";
}

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* Cursor-follow preview (desktop, fine pointers only) */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.5 });
  const py = useSpring(my, { stiffness: 140, damping: 20, mass: 0.5 });

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  }

  const hoveredProject = projects.find((p) => p.slug === hovered);

  return (
    <div ref={sectionRef} onPointerMove={onPointerMove} className="relative">
      {/* Desktop header row */}
      <div
        className={`hidden border-b border-line-strong pb-4 label-micro text-ivory-faint ${COLS}`}
        aria-hidden
      >
        <span>No.</span>
        <span>Status</span>
        <span>Project</span>
        <span>Field</span>
        <span>Result</span>
        <span>Year</span>
        <span className="text-right">Action</span>
      </div>

      <ul>
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06} y={18}>
            <li
              className="group/row relative border-b border-line"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHovered(p.slug);
              }}
              onPointerLeave={() => setHovered(null)}
            >
              <Link
                href={rowHref(p)}
                target={p.caseStudy ? undefined : "_blank"}
                rel={p.caseStudy ? undefined : "noopener noreferrer"}
                className="block py-6 transition-colors duration-500 md:py-7"
                aria-label={`${p.title} — ${p.status}, ${p.year}`}
              >
                {/* Desktop table row */}
                <div className={`hidden ${COLS}`}>
                  <span className="label-micro text-ivory-faint">{p.number}</span>
                  <span className="label-micro text-gold">{p.status}</span>
                  <span className="font-display text-[1.7rem] italic leading-none tracking-[-0.02em] text-ivory transition-transform duration-500 ease-editorial group-hover/row:translate-x-2">
                    {p.shortTitle}
                  </span>
                  <span className="label-micro text-ivory-muted transition-colors duration-500 group-hover/row:text-ivory">
                    {p.field}
                  </span>
                  <span className="label-micro text-ivory-muted transition-colors duration-500 group-hover/row:text-ivory">
                    {p.result}
                  </span>
                  <span className="label-micro text-ivory-faint">{p.year}</span>
                  <span className="label-micro text-right text-ivory-faint transition-colors duration-500 group-hover/row:text-gold">
                    {p.caseStudy ? "Memo →" : "Visit ↗"}
                  </span>
                </div>

                {/* Desktop expanding description */}
                <motion.div
                  className="hidden overflow-hidden md:block"
                  initial={false}
                  animate={{
                    height: hovered === p.slug && !reduced ? "auto" : 0,
                    opacity: hovered === p.slug ? 1 : 0,
                  }}
                  transition={{ duration: 0.55, ease: EASE }}
                  aria-hidden
                >
                  <p className="max-w-[62ch] pt-5 text-[0.95rem] leading-[1.6] text-ivory-muted md:pl-[12rem]">
                    {p.oneLiner} {p.description.split(". ")[0]}.
                  </p>
                </motion.div>

                {/* Mobile stacked record */}
                <div className="md:hidden">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="label-micro text-ivory-faint">{p.number}</span>
                    <span className="label-micro text-gold">
                      {p.status} / {p.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[2rem] italic leading-[1.02] tracking-[-0.02em] text-ivory">
                    {p.shortTitle}
                  </h3>
                  <p className="label-micro mt-2 text-ivory-muted">
                    {p.field} — {p.result}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.55] text-ivory-muted">
                    {p.oneLiner}
                  </p>
                  <span className="label-micro mt-4 inline-flex min-h-[28px] items-center gap-2 text-gold">
                    {p.caseStudy ? "Read the memo" : "Visit project"}
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>

      {/* Floating image preview */}
      <AnimatePresence>
        {hoveredProject?.image && !reduced && (
          <motion.div
            key={hoveredProject.slug}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{ x: px, y: py }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
            aria-hidden
          >
            <div className="-translate-y-1/2 translate-x-10 border border-gold/40 bg-ink p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <Image
                src={hoveredProject.image.src}
                alt=""
                width={420}
                height={Math.round(
                  (420 / hoveredProject.image.width) * hoveredProject.image.height,
                )}
                sizes="420px"
                className="block h-auto w-[420px]"
              />
              <span className="label-micro absolute -bottom-0.5 left-1.5 bg-ink px-2 py-1 text-gold">
                View
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
