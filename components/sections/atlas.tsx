import { Check, Minus } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { AtlasConstellation, atlasRings } from "@/components/visuals/atlas-constellation";
import { atlas } from "@/lib/content";

type AtlasProps = {
  /** Homepage teaser vs full ambition page. */
  variant?: "teaser" | "full";
};

export function Atlas({ variant = "teaser" }: AtlasProps) {
  const full = variant === "full";
  const title = full ? atlas.title : atlas.teaserTitle;
  const intro = full ? atlas.intro : atlas.teaserIntro;

  return (
    <Section id="atlas" labelledBy="atlas-title" className="bg-ink-900">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 xl:col-span-5">
          <SectionHeader
            id="atlas-title"
            index={atlas.index}
            eyebrow={atlas.eyebrow}
            title={title}
            intro={intro}
          />

          <Reveal className="mt-8 flex flex-wrap items-center gap-3">
            <StageBadge stage="concept" />
            <Label className="text-brass-400">{atlas.comingSoon}</Label>
          </Reveal>

          {full ? (
            <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {atlas.principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 70} className="border-t hairline pt-5">
                  <dt className="font-serif text-xl font-normal text-ivory-50">{p.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ivory-400">{p.body}</dd>
                </Reveal>
              ))}
            </dl>
          ) : (
            <Reveal delay={100} className="mt-10">
              <ButtonLink href={atlas.depthCta.href} variant="solid">
                {atlas.depthCta.label}
              </ButtonLink>
            </Reveal>
          )}
        </div>

        <div className="lg:col-span-6 xl:col-span-7">
          <Reveal>
            <figure className="relative">
              <div className="relative mx-auto aspect-square w-full max-w-176">
                <AtlasConstellation className="size-full" />
              </div>
              <figcaption className="mx-auto mt-6 max-w-176">
                {full ? (
                  <ol className="grid grid-cols-2 gap-x-6 gap-y-2 sm:hidden">
                    {atlasRings.map((r, i) => (
                      <li key={r.id} className="text-label text-ivory-400">
                        <span className="text-sage-400">{String(i + 1).padStart(2, "0")}</span> {r.label}
                      </li>
                    ))}
                  </ol>
                ) : null}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t hairline pt-4">
                  <span className="text-label flex items-center gap-2 text-ivory-400">
                    <span aria-hidden className="size-2 rounded-full bg-sage-300" /> Illustrative documented
                    record
                  </span>
                  <span className="text-label flex items-center gap-2 text-ivory-400">
                    <span aria-hidden className="size-2 rounded-full border border-ivory-50/50" /> Not yet
                    documented
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ivory-500">{atlas.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      {full ? (
        <Reveal className="mt-20 border border-ivory-50/10 lg:mt-28">
          <div className="grid divide-ivory-50/10 md:grid-cols-2 md:divide-x">
            <div className="p-6 sm:p-10">
              <Label className="text-sage-300">Where this stands today</Label>
              <ul className="mt-6 space-y-4">
                {atlas.status.today.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-ivory-300">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-400" strokeWidth={1.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t hairline p-6 sm:p-10 md:border-t-0">
              <Label className="text-brass-400">What does not exist yet</Label>
              <ul className="mt-6 space-y-4">
                {atlas.status.notYet.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-ivory-300">
                    <Minus aria-hidden className="mt-0.5 size-4 shrink-0 text-brass-400" strokeWidth={1.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ) : null}
    </Section>
  );
}
