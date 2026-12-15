import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { Fragments } from "@/components/visuals/fragments";
import { why } from "@/lib/content";

export function Why() {
  return (
    <Section id="why" labelledBy="why-title">
      <Fragments className="pointer-events-none absolute -right-24 top-6 w-[44rem] max-w-none opacity-100 [mask-image:radial-gradient(closest-side,black,transparent)] sm:-right-10 lg:right-0 lg:w-[52rem]" />

      <SectionHeader
        id="why-title"
        index={why.index}
        eyebrow={why.eyebrow}
        title={why.title}
        intro={why.intro}
      />

      <div className="relative mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <figure>
              <span aria-hidden className="block font-serif text-7xl leading-none text-sage-500/60">
                “
              </span>
              <blockquote className="mt-2 font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] font-light italic leading-[1.22] tracking-[-0.01em] text-ivory-50 text-balance">
                {why.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-ivory-50/25" />
                <Label>ETERNA, founding principle</Label>
              </figcaption>
            </figure>
            <p className="mt-12 border-t hairline pt-8 font-serif text-lg font-light leading-snug text-ivory-100 sm:text-xl">
              {why.pivot[0]}{" "}
              <span className="text-ivory-50">{why.pivot[1]}</span>
            </p>
          </Reveal>
        </div>

        <ol className="border-t hairline lg:col-span-7">
          {why.fractures.map((item, i) => (
            <li key={item.id} className="border-b hairline">
              <Reveal delay={i * 60} className="grid gap-x-8 gap-y-3 py-8 sm:grid-cols-[4rem_1fr] sm:py-10">
                <Label className="pt-1.5 text-sage-400">{String(i + 1).padStart(2, "0")}</Label>
                <div>
                  <h3 className="font-serif text-2xl font-normal leading-snug text-ivory-50 sm:text-[1.7rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-ivory-300">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
