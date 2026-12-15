import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { founder } from "@/lib/content";
import { cn } from "@/lib/cn";

type FounderProps = {
  /**
   * Homepage: cinematic still + real story band (shortened).
   * Subpage: same portrait language + full paragraphs; keep light for now.
   */
  variant?: "home" | "full";
};

export function Founder({ variant = "home" }: FounderProps) {
  const full = variant === "full";
  const paragraphs = full ? founder.paragraphs : founder.homeParagraphs;

  if (full) {
    return (
      <Section id="founder" labelledBy="founder-title">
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
      </Section>
    );
  }

  /* Homepage — Forma / Creator Camp: editorial polaroid still + story band */
  return (
    <Section id="founder" labelledBy="founder-title" className="overflow-hidden">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            {/* Polaroid / film frame — not a stock circle headshot */}
            <div className="relative border border-ivory-50/18 bg-ivory-100/92 p-3 pb-12 shadow-[0_22px_60px_-30px_rgba(0,0,0,0.9)] sm:p-3.5 sm:pb-14">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-950">
                <Image
                  src={founder.portrait.src}
                  alt={founder.portrait.alt}
                  width={founder.portrait.width}
                  height={founder.portrait.height}
                  className="size-full object-cover object-[48%_16%] saturate-[0.92]"
                  sizes="(max-width: 1024px) 90vw, 36vw"
                  priority={false}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,8,7,0.45)_0%,transparent_42%)]"
                />
              </div>
              <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 sm:inset-x-3.5 sm:bottom-3.5">
                <div>
                  <Label className="text-ink-850/70">{founder.name}</Label>
                  <p className="mt-0.5 font-serif text-base font-light text-ink-850/85">{founder.role}</p>
                </div>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-7">
          <SectionHeader
            id="founder-title"
            index={founder.index}
            eyebrow={founder.eyebrow}
            title={founder.title}
          />

          <div className="mt-8 space-y-6 font-serif text-[clamp(1.08rem,1.45vw,1.32rem)] font-light leading-[1.55] text-ivory-100">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <p
                  className={cn(
                    i === 0 &&
                      "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[3.8rem] first-letter:leading-[0.8] first-letter:text-sage-300",
                  )}
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Label className="text-ivory-400">Elsewhere</Label>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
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
            </div>
            <ButtonLink href={founder.depthCta.href}>{founder.depthCta.label}</ButtonLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
