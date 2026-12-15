import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { StageBadge } from "@/components/ui/stage-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { builds, stages } from "@/lib/content";
import { dalaDariEnabled } from "@/lib/site";
import { cn } from "@/lib/cn";

type BuildsProps = {
  /** Homepage: archive-plate media cards. Subpage: full privacy + points. */
  variant?: "home" | "full";
};

/** Ghost Open affordance — visual only when the whole card is the link. */
function OpenAffordance({ label }: { label: string }) {
  return (
    <span
      aria-hidden
      className="text-label inline-flex w-full items-center justify-between gap-6 border border-ivory-50/25 px-5 py-3.5 text-ivory-100 transition-colors duration-500 group-hover:border-ivory-50/60 group-hover:bg-ivory-50/5 group-focus-within:border-ivory-50/60 sm:w-auto sm:min-w-44 sm:self-start"
    >
      <span>{label}</span>
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
    </span>
  );
}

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
        className={cn(
          "mt-14 grid gap-10 lg:mt-20",
          items.length > 1 ? "lg:grid-cols-2 lg:items-stretch lg:gap-12" : "lg:max-w-2xl",
        )}
      >
        {items.map((item, i) => {
          const invite = item.homeInvite;

          if (full) {
            return (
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
                  className="text-display mt-5 text-[clamp(1.75rem,3vw,2.5rem)] text-ivory-50 text-balance"
                >
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ivory-300">{item.summary}</p>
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
                <div className="mt-auto pt-6">
                  <ButtonLink href={item.href} variant="outline" className="w-full sm:w-auto">
                    {item.cta}
                  </ButtonLink>
                </div>
              </Reveal>
            );
          }

          return (
            <Reveal key={item.id} delay={i * 90} className="h-full">
              <a
                href={item.href}
                aria-labelledby={`${item.id}-title`}
                className="group flex h-full w-full flex-col outline-none"
              >
                {/* Quiet dark archive frame — square plate, edge-to-edge art */}
                <div className="relative w-full max-w-[18.5rem] sm:max-w-[20rem]">
                  <div className="relative border border-[#5a4a38]/55 bg-[#2a2218] p-1.5 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.9)] sm:p-2">
                    <div className="relative aspect-square overflow-hidden bg-[#1a1510]">
                      {item.thumbnail ? (
                        <Image
                          src={item.thumbnail.src}
                          alt={item.thumbnail.alt}
                          width={item.thumbnail.width}
                          height={item.thumbnail.height}
                          className="size-full object-cover object-center"
                          sizes="(max-width: 640px) 74vw, 320px"
                          priority={i === 0}
                        />
                      ) : null}
                      {/* Soft bottom scrim so overlay stays readable on paper grain */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_top,rgba(14,11,8,0.92)_0%,rgba(14,11,8,0.72)_34%,rgba(14,11,8,0.32)_68%,transparent_100%)]"
                      />
                      {"homeOverlay" in item && item.homeOverlay ? (
                        <p
                          className={cn(
                            "absolute inset-x-3 bottom-3 z-10 max-w-[17rem] font-serif text-[0.88rem] font-light leading-snug tracking-[-0.01em] text-pretty text-ivory-50",
                            "drop-shadow-[0_1px_1px_rgba(0,0,0,0.55)]",
                            "motion-safe:transition-opacity motion-safe:duration-500",
                            "sm:inset-x-3.5 sm:bottom-3.5 sm:text-[0.92rem]",
                            /* Readable at rest; steps up on hover/focus */
                            "opacity-[0.88]",
                            "[@media(hover:hover)]:opacity-[0.78]",
                            "[@media(hover:hover)]:group-hover:opacity-100",
                            "[@media(hover:hover)]:group-focus-visible:opacity-100",
                          )}
                        >
                          {item.homeOverlay}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-1 flex-col sm:mt-8">
                  <div className="min-h-7">
                    <StageBadge stage={item.stage} />
                  </div>
                  <h3
                    id={`${item.id}-title`}
                    className="text-display mt-5 text-[clamp(1.75rem,3vw,2.5rem)] text-ivory-50 text-balance"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 min-h-[3.25rem] text-base leading-relaxed text-ivory-300">
                    {invite}
                  </p>
                  <div className="mt-auto pt-6">
                    <OpenAffordance label={item.cta} />
                  </div>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>

      {!full ? (
        <Reveal delay={180} className="mt-12">
          <ButtonLink href={builds.depthCta.href}>{builds.depthCta.label}</ButtonLink>
        </Reveal>
      ) : null}
    </Section>
  );
}
