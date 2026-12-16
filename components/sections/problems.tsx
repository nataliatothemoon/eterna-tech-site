import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { problems } from "@/lib/content";

/**
 * Homepage Problems — real-world stakes + honest pointers to live work.
 * No scroll-reveal on the items: content must paint even when below the fold
 * (screenshots, print, reduced motion, JS-less).
 */
export function Problems() {
  return (
    <Section id="problems" labelledBy="problems-title" className="bg-ink-900 py-24 sm:py-28 lg:py-32">
      <SectionHeader
        id="problems-title"
        index={problems.index}
        eyebrow={problems.eyebrow}
        title={problems.title}
        className="max-w-3xl"
      />

      <ol className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:gap-0 lg:border-t lg:border-ivory-50/12">
        {problems.items.map((item, i) => (
          <li
            key={item.id}
            className="flex h-full flex-col border border-ivory-50/12 p-7 sm:p-8 lg:border-0 lg:border-r lg:border-ivory-50/12 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
          >
            <Label className="text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
            <h3 className="mt-5 font-serif text-[clamp(1.4rem,1.8vw,1.75rem)] font-normal leading-snug text-ivory-50 text-balance">
              {item.title}
            </h3>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory-200 sm:text-base">
              {item.grounding}
            </p>
            {/* pt-* above the hairline (not margin) so the rule never hugs the grounding line. */}
            <div className="mt-auto pt-8 sm:pt-10">
              <div className="border-t border-ivory-50/12 pt-6 sm:pt-7">
                <p className="text-sm leading-relaxed text-ivory-300">{item.action.line}</p>
                <a
                  href={item.action.href}
                  className="text-label group mt-4 inline-flex min-h-11 items-center gap-2 text-ivory-50 transition-colors hover:text-sage-300"
                >
                  {item.action.label}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
