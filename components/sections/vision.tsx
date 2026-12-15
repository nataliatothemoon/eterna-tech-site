import { Building2, Network, Stethoscope, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { vision, type HorizonIcon } from "@/lib/content";
import { cn } from "@/lib/cn";

const icons: Record<HorizonIcon, LucideIcon> = {
  research: Network,
  health: Stethoscope,
};

/** Near horizons I–II only (III–IV cut per IA v2). Used on /atlas. */
export function Vision() {
  const count = vision.horizons.length;

  return (
    <Section id="vision" labelledBy="vision-title">
      <SectionHeader
        id="vision-title"
        index={vision.index}
        eyebrow={vision.eyebrow}
        title={vision.title}
        intro={vision.intro}
      />

      <div className="mt-14 lg:mt-20">
        <div aria-hidden className="relative hidden h-10 lg:block">
          <div className="absolute inset-x-0 top-1/2 h-px bg-linear-to-r from-sage-400 via-ivory-50/30 to-transparent" />
          <div
            className="absolute inset-x-0 top-1/2 grid"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          >
            {vision.horizons.map((h, i) => (
              <div key={h.id} className="relative">
                <span
                  className={cn(
                    "absolute -top-1.5 left-0 size-3 rounded-full border",
                    i === 0 ? "border-sage-300 bg-sage-300" : "border-ivory-50/40 bg-ink-950",
                  )}
                />
              </div>
            ))}
          </div>
        </div>

        <ol
          className={cn(
            "mt-4 grid gap-6 lg:gap-8",
            count === 2 ? "lg:grid-cols-2" : "lg:grid-cols-4",
          )}
        >
          {vision.horizons.map((h, i) => {
            const Icon = icons[h.icon];
            return (
              <li key={h.id}>
                <Reveal delay={i * 70} className="h-full border border-ivory-50/10 bg-ink-900 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <Label className="text-sage-400">{h.numeral}</Label>
                    <Icon aria-hidden className="size-5 text-sage-400" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-normal text-ivory-50">{h.title}</h3>
                  <Label className="mt-3 block text-ivory-400">{h.status}</Label>
                  <p className="mt-4 text-sm leading-relaxed text-ivory-300">{h.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-10 flex gap-5 border border-ivory-50/10 p-6 sm:p-8">
          <Building2 aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-400" strokeWidth={1.25} />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-xl text-ivory-50">{vision.partnerships.title}</h3>
              <Label className="text-ivory-400">{vision.partnerships.status}</Label>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ivory-300">{vision.partnerships.body}</p>
            <p className="mt-4 text-xs leading-relaxed text-ivory-500">{vision.note}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
