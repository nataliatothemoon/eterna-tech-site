import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { exists } from "@/lib/content";
import { dalaDariEnabled } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export function Exists() {
  return (
    <Section id="exists" labelledBy="exists-title" flush className="!py-16 sm:!py-20 lg:!py-24">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Label className="text-sage-300">{exists.eyebrow}</Label>
            <h2
              id="exists-title"
              className="text-display mt-4 text-[clamp(1.75rem,3.2vw,2.6rem)] text-ivory-50 text-balance"
            >
              {exists.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ivory-300">{exists.intro}</p>
          </div>
        </div>
      </Reveal>

      <ol className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-3">
        {exists.items.map((item, i) => {
          const href =
            item.id === "kazakh" && dalaDariEnabled
              ? "/dala-dari"
              : item.href;
          const cta =
            item.id === "kazakh" && dalaDariEnabled
              ? "Open Dala Dari"
              : item.cta;
          const pending =
            item.id === "kazakh" && !dalaDariEnabled
              ? item.pending
              : null;

          return (
            <Reveal
              key={item.id}
              as="li"
              delay={i * 70}
              className="flex flex-col border border-ivory-50/10 bg-ink-900 p-5 sm:p-6"
            >
              <StageBadge stage={item.stage} />
              <h3 className="mt-5 font-serif text-xl font-normal text-ivory-50 sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-300">{item.body}</p>
              <div className="mt-6 border-t hairline pt-4">
                {href && cta ? (
                  <a
                    href={href}
                    className="text-label group inline-flex min-h-11 items-center gap-3 text-ivory-100 transition-colors hover:text-sage-300"
                  >
                    {cta}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </a>
                ) : (
                  <p className="text-label text-ivory-400">{pending}</p>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
