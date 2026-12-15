import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { Glyph } from "@/components/visuals/glyphs";
import { initiatives, stages } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Initiatives() {
  return (
    <Section id="initiatives" labelledBy="initiatives-title" className="bg-ink-900">
      <SectionHeader
        id="initiatives-title"
        index={initiatives.index}
        eyebrow={initiatives.eyebrow}
        title={initiatives.title}
        intro={initiatives.intro}
      />

      <div className="mt-16 space-y-6 lg:mt-24 lg:space-y-0 lg:border-t lg:hairline">
        {initiatives.items.map((item, i) => (
          <Reveal
            key={item.id}
            as="article"
            aria-labelledby={`${item.id}-title`}
            className="lg:border-b lg:hairline"
          >
            <div className="grid border border-ivory-50/10 bg-ink-950 lg:border-0 lg:bg-transparent">
              <div className="grid lg:grid-cols-12">
                {/* Visual */}
                <div
                  className={cn(
                    "relative border-b border-ivory-50/10 bg-ink-850 lg:col-span-5 lg:border-b-0 lg:bg-ink-950",
                    i % 2 === 1 && "lg:order-2",
                  )}
                >
                  <div className="relative p-6 sm:p-10 lg:p-12">
                    <Glyph id={item.glyph} className="mx-auto h-auto w-full max-w-md" />
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <Label className="text-ivory-500">{item.code}</Label>
                      <Label className="text-ivory-500">{item.caption}</Label>
                    </div>
                  </div>
                </div>

                {/* Copy */}
                <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12 lg:pl-16">
                  <StageBadge stage={item.stage} />
                  <h3
                    id={`${item.id}-title`}
                    className="text-display mt-6 text-[clamp(1.9rem,3.4vw,3rem)] text-ivory-50 text-balance"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-300 sm:text-lg">
                    {item.summary}
                  </p>
                  <ul className="mt-8 max-w-2xl divide-y divide-ivory-50/10 border-y hairline">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-4 py-3.5 text-sm leading-relaxed text-ivory-400">
                        <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-sage-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="text-label mt-6 text-ivory-500">{stages[item.stage].note}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
