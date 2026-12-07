"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  text: string;
  eyebrow?: string;
  className?: string;
}

/**
 * Scroll-linked manifesto. Each word sits muted and activates, in reading
 * order, as it crosses the trigger line. One IntersectionObserver, one state
 * update per word, no scroll listener.
 */
export function WordReveal({ text, eyebrow, className }: WordRevealProps) {
  const words = text.split(" ");
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number[]>([]);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (reduce) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hits: number[] = [];
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(index)) hits.push(index);
          }
        });
        if (hits.length) {
          setActive((prev) => Array.from(new Set([...prev, ...hits])));
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0.4 },
    );

    nodeRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [reduce, text]);

  return (
    <section
      className={cn(
        "relative border-t border-[color:var(--color-line)]",
        "px-6 lg:px-10 py-28 md:py-40",
        className,
      )}
      aria-label="Thesis"
    >
      <div className="mx-auto max-w-5xl">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[color:var(--color-solar-gold)] mb-8">
            {eyebrow}
          </p>
        )}
        <p className="font-display font-bold leading-[1.08] tracking-[-0.01em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[color:var(--color-warm-off-white)]">
          {words.map((word, i) => {
            const on = reduce === true || active.includes(i);
            return (
              <span
                key={`${word}-${i}`}
                ref={(node) => {
                  nodeRefs.current[i] = node;
                }}
                data-index={i}
                className={cn(
                  "inline-block mr-[0.25em] transition-opacity duration-500",
                  "ease-[var(--ease-out-quint)]",
                  on ? "opacity-100" : "opacity-25",
                )}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
