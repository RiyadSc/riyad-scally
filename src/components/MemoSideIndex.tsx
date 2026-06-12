"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string; n: string };

/** Sticky memo contents with scroll-spy highlighting (desktop). */
export function MemoSideIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Memo contents" className="hidden md:block">
      <div className="sticky top-28">
        <p className="label-micro mb-7 text-ivory-faint">Contents</p>
        <ol className="space-y-3.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`group flex items-baseline gap-3 py-0.5 transition-colors duration-400 ${
                  active === item.id
                    ? "text-gold"
                    : "text-ivory-faint hover:text-ivory-muted"
                }`}
              >
                <span className="label-micro w-6">{item.n}</span>
                <span className="label-micro">{item.label}</span>
                <span
                  aria-hidden
                  className={`ml-1 h-px flex-1 origin-left self-center transition-transform duration-500 ease-editorial ${
                    active === item.id
                      ? "scale-x-100 bg-gold/60"
                      : "scale-x-0 bg-line"
                  }`}
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
