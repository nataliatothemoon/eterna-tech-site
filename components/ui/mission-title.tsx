"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

type MissionTitleProps = {
  id: string;
  /** Lowercase graphic brand, e.g. "eterna". */
  brand: string;
  /** Remainder of the mission sentence (unchanged wording). */
  rest: string;
  /** Full accessible heading string. */
  accessibleTitle: string;
  className?: string;
};

/**
 * Mission heading: chunky lowercase wordmark + serif sentence as one h2.
 * Letters start slightly open and soft, then draw together on scroll-in;
 * hover tightens them a touch more. Fully visible without JS / with reduced motion.
 */
export function MissionTitle({
  id,
  brand,
  rest,
  accessibleTitle,
  className,
}: MissionTitleProps) {
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const letters = Array.from(brand);
  const mid = (letters.length - 1) / 2;

  useEffect(() => {
    const node = wordmarkRef.current;
    if (!node) return;

    const settle = () => {
      node.dataset.settled = "true";
    };

    if (typeof IntersectionObserver === "undefined") {
      settle();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            settle();
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px", threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 id={id} className={cn("mission-heading mt-10 text-ivory-50", className)}>
      <span className="sr-only">{accessibleTitle}</span>
      <span aria-hidden="true" className="mission-heading-visual">
        <span
          ref={wordmarkRef}
          data-wordmark
          className="mission-wordmark font-wordmark"
        >
          {letters.map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              className="mission-letter"
              style={{ "--spread": i - mid } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
        <span className="mission-rest">{rest}</span>
      </span>
    </h2>
  );
}
