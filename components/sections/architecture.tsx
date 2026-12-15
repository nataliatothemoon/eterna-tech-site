import { FlaskConical, Landmark, Leaf, Microscope, ScrollText, Stethoscope, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { architecture, type LayerIcon } from "@/lib/content";

const icons: Record<LayerIcon, LucideIcon> = {
  traditions: Landmark,
  materia: Leaf,
  formulations: FlaskConical,
  diagnostics: Stethoscope,
  evidence: Microscope,
  provenance: ScrollText,
};

export function Architecture() {
  return (
    <Section id="architecture" labelledBy="architecture-title">
      <SectionHeader
        id="architecture-title"
        index={architecture.index}
        eyebrow={architecture.eyebrow}
        title={architecture.title}
        intro={architecture.intro}
      />

      <ol className="mt-16 border-t hairline lg:mt-24">
        {architecture.layers.map((layer, i) => {
          const Icon = icons[layer.icon];
          return (
            <li key={layer.id} className="border-b hairline">
              <Reveal
                delay={(i % 3) * 60}
                className="group relative grid gap-x-10 gap-y-5 py-8 transition-colors duration-700 hover:bg-ivory-50/2.5 sm:py-10 lg:grid-cols-12 lg:items-start lg:px-4"
              >
                <div className="flex items-center gap-5 lg:col-span-4">
                  <Label className="w-7 text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
                  <Icon aria-hidden className="size-5 text-sage-400" strokeWidth={1.25} />
                  <h3 className="font-serif text-2xl font-normal text-ivory-50 sm:text-[1.7rem]">{layer.title}</h3>
                </div>
                <p className="max-w-xl text-base leading-relaxed text-ivory-300 lg:col-span-5">{layer.body}</p>
                <ul
                  aria-label={`${layer.title} records`}
                  className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end"
                >
                  {layer.records.map((r) => (
                    <li key={r} className="text-label border border-ivory-50/12 px-2.5 py-1.5 text-ivory-400">
                      {r}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-sage-400/60 transition-transform duration-700 group-hover:scale-x-100"
                />
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h3 className="text-display text-[clamp(1.75rem,3vw,2.6rem)] text-ivory-50">
            {architecture.terminology.title}
          </h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-300">{architecture.terminology.body}</p>
        </div>
        <ul className="grid grid-cols-3 gap-px border border-ivory-50/10 bg-ivory-50/10 lg:col-span-6">
          {architecture.terminology.examples.map((e) => (
            <li key={e.term} className="bg-ink-950 p-5 sm:p-6">
              <p className="font-serif text-2xl italic text-ivory-50 sm:text-3xl">{e.term}</p>
              <Label className="mt-3 block text-ivory-500">{e.origin}</Label>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
