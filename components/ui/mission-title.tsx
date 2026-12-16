"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type MissionTitleProps = {
  id: string;
  /** Lowercase graphic brand, e.g. "eterna". */
  brand: string;
  /**
   * Desktop line breaks for the serif sentence (after the brand on line 1).
   * Mobile ignores these and wraps the joined sentence naturally.
   */
  lines: readonly [string, string, string];
  /** Full accessible heading string. */
  accessibleTitle: string;
  className?: string;
};

function Wordmark({ brand }: { brand: string }) {
  return (
    <span data-wordmark className="mission-wordmark font-wordmark">
      {Array.from(brand).map((letter, i) => (
        <span key={`${letter}-${i}`} className="mission-letter">
          {letter}
        </span>
      ))}
    </span>
  );
}

/**
 * Mission heading: Unbounded lowercase wordmark inline in a Newsreader display
 * sentence. Tracking opens then settles on scroll-in; hover tightens gently
 * without colliding letters or shifting the left edge. Visible without JS.
 */
export function MissionTitle({
  id,
  brand,
  lines,
  accessibleTitle,
  className,
}: MissionTitleProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = headingRef.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>("[data-wordmark]")];
    if (!nodes.length) return;

    const settle = () => {
      for (const node of nodes) node.dataset.settled = "true";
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
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px", threshold: 0.35 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <h2
      ref={headingRef}
      id={id}
      className={cn(
        "text-display mt-10 text-[clamp(1.8rem,3.85vw,3.35rem)] leading-[1.14] tracking-[-0.018em] text-ivory-50",
        className,
      )}
    >
      <span className="sr-only">{accessibleTitle}</span>
      <span aria-hidden="true" className="mission-heading-visual">
        {/*
          One wordmark. Desktop: nowrap line 1 + forced breaks.
          Mobile: full sentence wraps naturally (nowrap disabled).
        */}
        <span className="sm:whitespace-nowrap">
          <Wordmark brand={brand} />
          {"\u00A0"}
          <span className="sm:hidden">
            {`${lines[0]} ${lines[1]} has already\u00A0learned.`}
          </span>
          <span className="hidden sm:inline">{lines[0]}</span>
        </span>
        <span className="hidden sm:inline">
          <br />
          {lines[1]}
          <br />
          {lines[2]}
        </span>
      </span>
    </h2>
  );
}
