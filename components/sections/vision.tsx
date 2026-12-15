import { Activity, Building2, Network, Watch, Stethoscope, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { vision, type HorizonIcon } from "@/lib/content";
import { cn } from "@/lib/cn";

const icons: Record<HorizonIcon, LucideIcon> = {
  research: Network,
  health: Stethoscope,
  longitudinal: Activity,
  wearables: Watch,
};

export function Vision() {
  return (
    <Section id="vision" labelledBy="vision-title" className="bg-ink-900">
      <SectionHeader
        id="vision-title"
        index={vision.index}
        eyebrow={vision.eyebrow}
        title={vision.title}
        intro={vision.intro}
      />

      <div className="mt-16 lg:mt-24">
        {/* Horizon track (desktop) */}
        <div aria-hidden className="relative hidden h-10 lg:block">
          <div className="absolute inset-x-0 top-1/2 h-px bg-linear-to-r from-sage-400 via-ivory-50/30 to-transparent" />
          <div className="absolute inset-x-0 top-1/2 grid grid-cols-4">
            {vision.horizons.map((h, i) => (
              <div key={h.id} className="relative">
                <span
                  className={cn(
                    "absolute -top-1.5 left-0 size-3 rounded-full border",
                    i === 0 ? "border-sage-300 bg-sage-300" : "border-ivory-50/40 bg-ink-900",
                  )}
                />
              </div>
            ))}
          </div>
        </div>

        <ol className="grid gap-px border border-ivory-50/10 bg-ivory-50/10 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:border-0 lg:bg-transparent lg:gap-6">
          {vision.horizons.map((h, i) => {
            const Icon = icons[h.icon];
            const current = i === 0;
            return (
              <li key={h.id} className="bg-ink-900 lg:bg-transparent">
                <Reveal
                  delay={i * 90}
                  className={cn(
                    "flex h-full flex-col p-6 sm:p-8 lg:border lg:border-ivory-50/10 lg:p-7",
                    current && "lg:border-sage-400/40 lg:bg-forest-700/10",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Label className="text-sage-400">Horizon {h.numeral}</Label>
                    <Icon aria-hidden className="size-5 text-ivory-400" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-10 font-serif text-2xl font-normal leading-tight text-ivory-50 sm:mt-12">
                    {h.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ivory-400">{h.body}</p>
                  <Label className={cn("mt-8 block border-t hairline pt-4", current ? "text-sage-300" : "text-ivory-500")}>
                    {h.status}
                  </Label>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Cross-cutting partnerships */}
        <Reveal className="mt-6 flex flex-col gap-6 border border-ivory-50/10 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex items-center gap-4 lg:w-1/3">
            <Building2 aria-hidden className="size-5 shrink-0 text-sage-400" strokeWidth={1.25} />
            <h3 className="font-serif text-2xl font-normal text-ivory-50">{vision.partnerships.title}</h3>
          </div>
          <p className="text-sm leading-relaxed text-ivory-400 lg:flex-1">{vision.partnerships.body}</p>
          <Label className="text-sage-300 lg:text-right">{vision.partnerships.status}</Label>
        </Reveal>

        <Reveal>
          <p className="mt-8 max-w-3xl border-l border-brass-400/50 pl-5 text-sm leading-relaxed text-ivory-300">
            {vision.note}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
