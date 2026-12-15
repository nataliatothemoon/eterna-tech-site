import { ShieldCheck } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { methodology } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Methodology() {
  const { ladder } = methodology;
  const split = ladder.brackets.splitAfter;

  return (
    <Section id="methodology" labelledBy="methodology-title">
      <SectionHeader
        id="methodology-title"
        index={methodology.index}
        eyebrow={methodology.eyebrow}
        title={methodology.title}
        intro={methodology.intro}
      />

      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        {/* Pillars */}
        <div className="lg:col-span-6">
          <ol className="grid gap-px border border-ivory-50/10 bg-ivory-50/10 sm:grid-cols-2">
            {methodology.pillars.map((p, i) => (
              <li key={p.id} className="bg-ink-950">
                <Reveal delay={i * 70} className="h-full p-6 sm:p-8">
                  <Label className="text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
                  <h3 className="mt-6 font-serif text-2xl font-normal text-ivory-50 sm:text-[1.7rem]">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-400">{p.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-10 border border-ivory-50/10 bg-ink-900 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck aria-hidden className="size-5 text-sage-400" strokeWidth={1.25} />
              <Label className="text-ivory-300">Editorial commitments</Label>
            </div>
            <ul className="mt-5 space-y-3">
              {methodology.commitments.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-ivory-300">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-sage-400" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Evidence vocabulary */}
        <div className="lg:col-span-6">
          <Reveal>
            <h3 className="text-display text-[clamp(1.6rem,2.6vw,2.2rem)] text-ivory-50">{ladder.title}</h3>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory-400">{ladder.intro}</p>
          </Reveal>

          <ol className="mt-10">
            {ladder.levels.map((level, i) => {
              const earned = i >= split;
              return (
                <li key={level.id}>
                  {i === 0 || i === split ? (
                    <Reveal className={cn("flex items-center gap-4 pb-4", i === split && "pt-6")}>
                      <span aria-hidden className={cn("h-px w-6", earned ? "bg-sage-400" : "bg-brass-400/60")} />
                      <Label className={earned ? "text-sage-300" : "text-brass-400"}>
                        {i === 0 ? ladder.brackets.before : ladder.brackets.after}
                      </Label>
                    </Reveal>
                  ) : null}
                  <Reveal delay={(i % split) * 50} className="relative grid grid-cols-[2.5rem_1fr] gap-x-5">
                    {/* rail */}
                    <div className="relative flex justify-center">
                      <span
                        aria-hidden
                        className={cn(
                          "absolute top-6 -bottom-px w-px",
                          i === ladder.levels.length - 1 && "hidden",
                          earned ? "bg-sage-400/60" : "border-l border-dashed border-ivory-50/20",
                        )}
                      />
                      <span
                        aria-hidden
                        className={cn(
                          "relative z-10 mt-2 grid size-7 place-items-center rounded-full border font-mono text-[0.65rem]",
                          earned
                            ? "border-sage-400 bg-sage-400 text-ink-950"
                            : "border-ivory-50/30 bg-ink-950 text-ivory-400",
                        )}
                      >
                        {i + 1}
                      </span>
                    </div>
                    <div className="pb-7">
                      <h4 className="font-serif text-xl font-normal text-ivory-50">{level.label}</h4>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-ivory-400">{level.body}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
