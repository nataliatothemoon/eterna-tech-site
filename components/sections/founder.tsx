import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { founder } from "@/lib/content";
import { cn } from "@/lib/cn";

type FounderProps = {
  /** Homepage: cinematic still + teaser. Subpage: full story. */
  variant?: "teaser" | "full";
};

export function Founder({ variant = "teaser" }: FounderProps) {
  const full = variant === "full";
  const paragraphs = full
    ? founder.paragraphs
    : founder.paragraphs.slice(0, founder.teaserParagraphs);

  return (
    <Section id="founder" labelledBy="founder-title" className={full ? undefined : "overflow-hidden"}>
      {!full ? (
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-0 lg:items-stretch">
          {/* Cinematic still — Creator Camp media taste, ETERNA tokens */}
          <Reveal className="relative lg:col-span-7 lg:-ml-12 xl:-ml-16">
            <figure className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11] lg:aspect-auto lg:min-h-[28rem] lg:h-full">
              <Image
                src={founder.portrait.src}
                alt={founder.portrait.alt}
                width={founder.portrait.width}
                height={founder.portrait.height}
                className="size-full object-cover object-[50%_22%] saturate-[0.92]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority={false}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,8,7,0.55)_0%,transparent_45%)] lg:bg-[linear-gradient(to_right,transparent_55%,rgba(6,8,7,0.75)_100%)]"
              />
              <figcaption className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6">
                <Label className="text-ivory-200">{founder.name}</Label>
                <p className="mt-1 font-serif text-lg font-light text-ivory-50">{founder.role}</p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-5 lg:pl-12 xl:pl-16">
            <SectionHeader
              id="founder-title"
              index={founder.index}
              eyebrow={founder.eyebrow}
              title={founder.title}
            />
            <div className="mt-8 space-y-5 font-serif text-[clamp(1.05rem,1.4vw,1.25rem)] font-light leading-[1.55] text-ivory-100">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 70}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={160} className="mt-8">
              <ButtonLink href={founder.depthCta.href} variant="solid">
                {founder.depthCta.label}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      ) : (
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="founder-title"
              index={founder.index}
              eyebrow={founder.eyebrow}
              title={founder.title}
            />

            <Reveal className="mt-10 overflow-hidden border border-ivory-50/10">
              <figure className="relative aspect-[4/5] w-full sm:aspect-[3/4]">
                <Image
                  src={founder.portrait.src}
                  alt={founder.portrait.alt}
                  width={founder.portrait.width}
                  height={founder.portrait.height}
                  className="size-full object-cover object-[50%_18%] saturate-[0.92]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,8,7,0.5)_0%,transparent_40%)]"
                />
              </figure>
              <div className="border-t hairline px-5 py-5">
                <p className="font-serif text-xl text-ivory-50">{founder.name}</p>
                <Label className="mt-1 block text-ivory-400">{founder.role}</Label>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-8">
              <Label className="text-ivory-400">Elsewhere</Label>
              <ul className="mt-4 space-y-1">
                {founder.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm text-ivory-300 underline decoration-ivory-50/20 underline-offset-4 transition-colors hover:text-ivory-50 hover:decoration-ivory-50/60"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-7 font-serif text-[clamp(1.15rem,1.6vw,1.4rem)] font-light leading-[1.55] text-ivory-100">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p
                    className={cn(
                      i === 0 &&
                        "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.4rem] first-letter:leading-[0.8] first-letter:text-sage-300",
                    )}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
