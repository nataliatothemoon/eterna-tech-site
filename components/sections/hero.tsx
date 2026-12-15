import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { Globe } from "@/components/visuals/globe";
import { hero } from "@/lib/content";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--intro-delay": `${ms}ms` }) as CSSProperties;

/**
 * H3 — full-bleed manifesto: brand-dominant type over globe vignette,
 * one display line, short support, CTAs lower-left. No meta strip.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <div aria-hidden className="guides pointer-events-none absolute inset-0 -z-20 opacity-50" />
      <div
        className="intro pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-55 sm:opacity-85"
        style={delay(120)}
      >
        <Globe className="h-auto w-[min(160vw,92rem)] max-w-none translate-x-[14%] translate-y-[6%] sm:w-[min(120vw,88rem)] sm:translate-x-[12%] sm:translate-y-0 lg:translate-x-[18%]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_75%,rgba(6,8,7,0.94)_0%,rgba(6,8,7,0.72)_38%,rgba(6,8,7,0.35)_62%,transparent_82%)]"
      />
      {/* Keep the mobile eyebrow readable: darken the top band where globe nodes sit. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-[linear-gradient(to_bottom,rgba(6,8,7,0.88)_0%,rgba(6,8,7,0.45)_55%,transparent_100%)] sm:hidden"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(6,8,7,0.92)_0%,transparent_42%)]"
      />

      <Container className="relative flex flex-1 flex-col justify-end pb-16 pt-36 sm:pb-24 lg:pb-28 lg:pt-40">
        <div className="intro flex items-center gap-4" style={delay(100)}>
          <span aria-hidden className="h-px w-10 bg-sage-400/70" />
          <Label className="text-sage-300">{hero.eyebrow}</Label>
        </div>

        <h1
          id="hero-title"
          className="intro mt-6 font-serif text-[clamp(3.4rem,19vw,13.5rem)] font-light leading-[0.9] tracking-[0.05em] text-ivory-50 sm:text-[clamp(3.4rem,16.5vw,13.5rem)]"
          style={{ ...delay(220), fontVariationSettings: '"opsz" 144' }}
        >
          ETERNA
        </h1>

        <p
          className="intro mt-10 max-w-3xl font-serif text-[clamp(1.45rem,3.1vw,2.35rem)] font-light leading-[1.22] tracking-[-0.01em] text-ivory-50 text-pretty sm:mt-12"
          style={delay(400)}
        >
          {hero.mission}
        </p>

        <p
          className="intro mt-5 max-w-xl font-serif text-lg font-light leading-snug text-ivory-200 sm:text-xl"
          style={delay(500)}
        >
          {hero.support}
        </p>

        <div className="intro mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row" style={delay(620)}>
          <ButtonLink href={hero.primaryCta.href} variant="solid" className="sm:min-w-56">
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} className="sm:min-w-56">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
