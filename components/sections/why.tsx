import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { MissionTitle } from "@/components/ui/mission-title";
import { Fragments } from "@/components/visuals/fragments";
import { methodTeaser, why } from "@/lib/content";

/**
 * Homepage Mission — one idea, few words.
 * Problems live in the next section.
 */
export function Why() {
  return (
    <Section id="mission" labelledBy="mission-title" className="py-28 sm:py-36 lg:py-44">
      <Fragments className="pointer-events-none absolute -right-24 top-10 w-[40rem] max-w-none opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)] sm:-right-10 lg:right-0 lg:w-[48rem]" />

      <div className="relative max-w-[78rem]">
        <Reveal>
          <div className="flex items-center gap-4">
            <Label className="text-sage-400">{why.index}</Label>
            <span aria-hidden className="h-px w-10 bg-ivory-50/25" />
            <Label>{why.eyebrow}</Label>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <MissionTitle
            id="mission-title"
            brand={why.titleBrand}
            lines={why.titleLines}
            accessibleTitle={why.accessibleTitle}
          />
        </Reveal>

        <Reveal delay={160} className="mt-14 flex flex-col gap-8 border-t hairline pt-10 sm:mt-16 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pt-12">
          {/* Break between the two sentences so “foundation.” never orphans. */}
          <p className="max-w-xl font-serif text-[clamp(1.25rem,2vw,1.55rem)] font-light leading-snug text-ivory-200">
            <span className="block sm:inline sm:whitespace-nowrap">{why.pivot[0]}</span>
            <span className="mt-1 block text-ivory-50 sm:mt-0 sm:inline sm:whitespace-nowrap">
              {" "}
              {why.pivot[1]}
            </span>
          </p>
          <ButtonLink href={methodTeaser.cta.href} className="shrink-0 self-start sm:self-auto">
            {methodTeaser.cta.label}
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}
