import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { Fragments } from "@/components/visuals/fragments";
import { methodTeaser, why } from "@/lib/content";

/** Homepage Mission band — quote + ≤3 fractures + link to /method. */
export function Why() {
  const homeIds = new Set<string>(why.homeFractureIds);
  const fractures = why.fractures.filter((f) => homeIds.has(f.id));

  return (
    <Section id="mission" labelledBy="mission-title">
      <Fragments className="pointer-events-none absolute -right-24 top-6 w-[44rem] max-w-none opacity-100 [mask-image:radial-gradient(closest-side,black,transparent)] sm:-right-10 lg:right-0 lg:w-[52rem]" />

      <SectionHeader
        id="mission-title"
        index={why.index}
        eyebrow={why.eyebrow}
        title={why.title}
        intro={why.intro}
      />

      <div className="relative mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <figure>
              <span aria-hidden className="block font-serif text-7xl leading-none text-sage-500/60">
                “
              </span>
              <blockquote className="mt-2 font-serif text-[clamp(1.55rem,2.6vw,2.25rem)] font-light italic leading-[1.22] tracking-[-0.01em] text-ivory-50 text-balance">
                {why.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-ivory-50/25" />
                <Label>{why.quoteAttribution}</Label>
              </figcaption>
            </figure>

            <div className="mt-12 border-t hairline pt-10 sm:mt-14 sm:pt-12">
              <p className="font-serif text-[clamp(1.35rem,2.2vw,1.7rem)] font-light leading-snug text-ivory-100">
                {why.pivot[0]}{" "}
                <span className="text-ivory-50">{why.pivot[1]}</span>
              </p>
              <div className="mt-8">
                <ButtonLink href={methodTeaser.cta.href}>{methodTeaser.cta.label}</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-8 border-b hairline pb-7 sm:mb-9 sm:pb-8">
              <Label className="text-sage-400">{why.problemsEyebrow}</Label>
              <h3 className="text-display mt-3 text-[clamp(1.35rem,2.2vw,1.75rem)] text-ivory-50 text-balance">
                {why.problemsHeading}
              </h3>
            </div>
          </Reveal>
          <ol className="border-t hairline">
            {fractures.map((item, i) => (
              <li key={item.id} className="border-b hairline">
                <Reveal delay={i * 60} className="grid gap-x-8 gap-y-3 py-8 sm:grid-cols-[4rem_1fr] sm:py-9">
                  <Label className="pt-1.5 text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
                  <div>
                    <h3 className="font-serif text-2xl font-normal leading-snug text-ivory-50 sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-ivory-300">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
