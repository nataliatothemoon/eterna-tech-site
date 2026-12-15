import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { builds, stages } from "@/lib/content";
import { dalaDariEnabled } from "@/lib/site";

export function Builds() {
  return (
    <Section id="builds" labelledBy="builds-title">
      <SectionHeader
        id="builds-title"
        index={builds.index}
        eyebrow={builds.eyebrow}
        title={builds.title}
        intro={builds.intro}
      />

      <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-2">
        {builds.items.map((item, i) => {
          const live = item.id !== "dala-dari" || dalaDariEnabled;
          return (
            <Reveal
              key={item.id}
              as="article"
              delay={i * 90}
              aria-labelledby={`${item.id}-title`}
              className="flex flex-col border border-ivory-50/10 bg-ink-900 p-6 sm:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <StageBadge stage={item.stage} />
                <Label className="text-ivory-500">{item.code}</Label>
              </div>
              <h3
                id={`${item.id}-title`}
                className="text-display mt-8 text-[clamp(1.9rem,3.2vw,2.75rem)] text-ivory-50 text-balance"
              >
                {item.title}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-ivory-300">{item.summary}</p>
              <ul className="mt-8 divide-y divide-ivory-50/10 border-y hairline">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-4 py-3.5 text-sm leading-relaxed text-ivory-400">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-sage-400" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-l border-sage-400/50 pl-4 text-sm leading-relaxed text-ivory-300">
                {item.privacy}
              </p>
              <p className="text-label mt-6 text-ivory-500">{stages[item.stage].note}</p>
              <div className="mt-auto pt-8">
                {live ? (
                  <ButtonLink href={item.href} variant={item.id === "lingua-map" ? "solid" : "outline"} className="w-full sm:w-auto">
                    {item.cta}
                  </ButtonLink>
                ) : (
                  <p className="text-label text-ivory-400">{"pending" in item ? item.pending : null}</p>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
