"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Mark, Wordmark } from "./logo";
import type { NavItem } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header({ nav }: { nav: readonly NavItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Close on Escape, lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Collapse the menu if the viewport grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="text-label fixed left-4 top-4 z-[90] -translate-y-[120%] bg-ivory-50 px-4 py-3 text-ink-950 opacity-0 pointer-events-none transition-[transform,opacity] focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:pointer-events-auto"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-ivory-50/10 bg-ink-950/80 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-352 items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={close}
            aria-label="ETERNA, back to top"
            className="flex items-center gap-3 text-ivory-50"
          >
            <Mark />
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-label inline-flex min-h-11 items-center whitespace-nowrap text-ivory-300 transition-colors duration-300 hover:text-ivory-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 grid size-11 place-items-center text-ivory-50 xl:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      {/* Mobile navigation panel */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-ink-950/98 pt-16 backdrop-blur-xl xl:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-352 px-5 pb-12 pt-8 sm:px-8">
          <ul className="divide-y divide-ivory-50/10 border-y hairline">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline gap-5 py-5 text-ivory-50"
                >
                  <span className="text-label text-sage-400">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-3xl font-light tracking-tight">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-label mt-8 text-ivory-500">eternalabs.tech</p>
        </nav>
      </div>
    </>
  );
}
