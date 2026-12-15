import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { builds, stages } from "@/lib/content";
import { dalaDariEnabled } from "@/lib/site";

type BuildsProps = {
  /** Homepage: compact cards. Subpage: full privacy + points. */
  variant?: "home" | "full";
};

export function Builds({ variant = "home" }: BuildsProps) {
  const items = builds.items.filter((item) => !item.requiresOrigin || dalaDariEnabled);
  const full = variant === "full";

  return (
    <Section id="tools" labelledBy="tools-title" flush={!full}>
      <SectionHeader
        id="tools-title"
        index={builds.index}
        eyebrow={builds.eyebrow}
        title={builds.title}
        intro={builds.intro}
      />

      <div
        className={`mt-14 grid gap-5 lg:mt-20 ${items.length > 1 ? "lg:grid-cols-2" : "lg:max-w-2xl"}`}
      >
        {items.map((item, i) => (
          <Reveal
            key={item.id}
            as="article"
            delay={i * 90}
            aria-labelledby={`${item.id}-title`}
            className="flex flex-col border border-ivory-50/10 bg-ink-900 p-6 sm:p-9"
          >
            <div className="flex items-center justify-between gap-4">
              <StageBadge stage={item.stage} />
              <Label className="text-ivory-400">{item.code}</Label>
            </div>
            <h3
              id={`${item.id}-title`}
              className="text-display mt-7 text-[clamp(1.75rem,3vw,2.5rem)] text-ivory-50 text-balance"
            >
              {item.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ivory-300">
              {full ? item.summary : item.homeSummary}
            </p>
            {full ? (
              <>
                <ul className="mt-7 divide-y divide-ivory-50/10 border-y hairline">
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
                <p className="text-label mt-5 text-ivory-400">{stages[item.stage].note}</p>
              </>
            ) : (
              <p className="text-label mt-5 text-ivory-400">{stages[item.stage].note}</p>
            )}
            <div className="mt-auto pt-7">
              <ButtonLink
                href={item.href}
                variant={item.id === "lingua-map" ? "solid" : "outline"}
                className="w-full sm:w-auto"
              >
                {item.cta}
              </ButtonLink>
            </div>
          </Reveal>
        ))}
      </div>

      {!full ? (
        <Reveal delay={180} className="mt-10">
          <ButtonLink href={builds.depthCta.href}>{builds.depthCta.label}</ButtonLink>
        </Reveal>
      ) : null}
    </Section>
  );
}
