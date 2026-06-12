"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  caption?: string;
};

/** Gold hairline frame with scroll-driven scale-in and border draw. */
export function AnimatedAssetFrame({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 92vw",
  caption,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.045, 1]);
  const topW = useTransform(scrollYProgress, [0, 0.45], reduced ? [1, 1] : [0, 1]);
  const sideH = useTransform(scrollYProgress, [0.15, 0.65], reduced ? [1, 1] : [0, 1]);

  return (
    <figure ref={ref}>
      <div className="relative p-1.5 md:p-2.5">
        {/* Drawing hairlines */}
        <motion.span
          aria-hidden
          style={{ scaleX: topW }}
          className="absolute left-0 right-0 top-0 h-px origin-left bg-gold/45"
        />
        <motion.span
          aria-hidden
          style={{ scaleY: sideH }}
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gold/45"
        />
        <motion.span
          aria-hidden
          style={{ scaleY: sideH }}
          className="absolute bottom-0 right-0 top-0 w-px origin-top bg-gold/45"
        />
        <motion.span
          aria-hidden
          style={{ scaleX: topW }}
          transition={{ delay: 0.08, ease: EASE }}
          className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gold/45"
        />

        <div className="overflow-hidden bg-ink-soft">
          <motion.div style={{ scale }} className="will-change-transform">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={sizes}
              className="block h-auto w-full"
            />
          </motion.div>
        </div>
      </div>
      {caption ? (
        <figcaption className="label-micro mt-4 text-ivory-faint">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
