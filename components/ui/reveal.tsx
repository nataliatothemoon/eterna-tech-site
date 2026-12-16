"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in ms, useful for staggering siblings. */
  delay?: number;
  as?: ElementType;
  className?: string;
  "aria-labelledby"?: string;
};

/**
 * Fades and lifts content into view once. The hidden state is defined in
 * globals.css and only applies when scripting is enabled and the user has
 * not requested reduced motion, so content never depends on JavaScript.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
  "aria-labelledby": labelledBy,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const show = () => {
      node.dataset.visible = "true";
    };
    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }
    // No negative bottom margin: below-fold siblings in a tall section used
    // to stay opacity:0 forever if never scrolled into the shrunk root.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} data-reveal className={className} style={style} aria-labelledby={labelledBy}>
      {children}
    </Tag>
  );
}
