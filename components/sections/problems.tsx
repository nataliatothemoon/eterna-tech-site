import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { problems } from "@/lib/content";

/**
 * Homepage Problems — how the mission plays out in the real world.
 * One concrete line per item; Founder keeps the full story.
 */
export function Problems() {
  return (
    <Section id="problems" labelledBy="problems-title" className="bg-ink-900 py-24 sm:py-28 lg:py-32">
      <SectionHeader
        id="problems-title"
        index={problems.index}
        eyebrow={problems.eyebrow}
        title={problems.title}
        className="max-w-3xl"
      />

      <ol className="mt-14 border-t hairline sm:mt-16">
        {problems.items.map((item, i) => (
          <li key={item.id} className="border-b hairline">
            <Reveal
              delay={i * 70}
              className="grid gap-3 py-9 sm:grid-cols-[5rem_minmax(0,14rem)_1fr] sm:items-baseline sm:gap-x-10 sm:py-11 lg:grid-cols-[5rem_minmax(0,18rem)_1fr]"
            >
              <Label className="text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
              <h3 className="font-serif text-[clamp(1.35rem,2vw,1.7rem)] font-normal leading-snug text-ivory-50">
                {item.title}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-ivory-300 sm:text-[1.05rem]">
                {item.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
