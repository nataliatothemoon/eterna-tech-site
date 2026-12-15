import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { Mark } from "@/components/layout/logo";
import { founder } from "@/lib/content";

export function Founder() {
  return (
    <Section id="founder" labelledBy="founder-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader id="founder-title" index={founder.index} eyebrow={founder.eyebrow} title={founder.title} />

          <Reveal className="mt-12 flex items-center gap-5 border-t hairline pt-8">
            <span className="grid size-16 shrink-0 place-items-center border border-ivory-50/15 text-sage-400">
              <Mark className="size-9" />
            </span>
            <div>
              <p className="font-serif text-xl text-ivory-50">{founder.role}</p>
              <Label className="mt-1 block text-ivory-500">eternalabs.tech</Label>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-7 font-serif text-[clamp(1.2rem,1.7vw,1.5rem)] font-light leading-[1.55] text-ivory-100">
            {founder.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.4rem] first-letter:leading-[0.8] first-letter:text-sage-300" : undefined}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
