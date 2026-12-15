import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { ButtonLink } from "@/components/ui/button-link";
import { Globe } from "@/components/visuals/globe";
import { hero } from "@/lib/content";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--intro-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* Background: technical grid, globe, vignette */}
      <div aria-hidden className="guides pointer-events-none absolute inset-0 -z-20 opacity-70" />
      <div
        className="intro pointer-events-none absolute -right-[19%] top-[10%] -z-10 w-[135%] max-w-none opacity-60 sm:-right-[4%] sm:top-1/2 sm:w-[84vw] sm:-translate-y-[46%] sm:opacity-90 lg:-right-[6%] lg:w-[min(72vw,128svh)]"
        style={delay(150)}
      >
        <Globe className="h-auto w-full" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_80%,rgba(6,8,7,0.92)_0%,rgba(6,8,7,0.6)_45%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-ink-950 to-transparent"
      />

      <Container className="relative flex flex-1 flex-col justify-end pb-14 pt-36 sm:pb-20 lg:pt-40">
        <div className="intro flex items-center gap-4" style={delay(100)}>
          <span aria-hidden className="h-px w-10 bg-sage-400/70" />
          <Label className="text-sage-300">{hero.eyebrow}</Label>
        </div>

        <h1
          id="hero-title"
          className="intro mt-6 font-serif text-[clamp(3.4rem,19vw,13.5rem)] sm:text-[clamp(3.4rem,16.5vw,13.5rem)] font-light leading-[0.9] tracking-[0.05em] text-ivory-50"
          style={{ ...delay(250), fontVariationSettings: '"opsz" 144' }}
        >
          ETERNA
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              className="intro max-w-2xl font-serif text-[clamp(1.35rem,2.6vw,2.15rem)] font-light leading-[1.25] tracking-[-0.005em] text-ivory-100 text-pretty"
              style={delay(450)}
            >
              {hero.mission}
            </p>
            <p
              className="intro mt-5 max-w-xl text-base leading-relaxed text-ivory-300"
              style={delay(520)}
            >
              {hero.support}
            </p>

            <div className="intro mt-10 flex flex-col gap-3 sm:flex-row" style={delay(600)}>
              <ButtonLink href={hero.primaryCta.href} variant="solid" className="sm:min-w-64">
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} className="sm:min-w-64">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <div className="intro lg:col-span-5 lg:text-right" style={delay(750)}>
            <p className="font-serif text-[clamp(1.15rem,1.8vw,1.45rem)] font-light leading-snug text-ivory-100">
              {hero.principle[0]}
              <br />
              <span className="text-ivory-50">{hero.principle[1]}</span>
            </p>
          </div>
        </div>
      </Container>

      <div className="intro relative border-t hairline bg-ink-950/60 backdrop-blur-[2px]" style={delay(900)}>
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {hero.meta.map((item, i) => (
              <div
                key={item.label}
                className={`py-5 pr-4 lg:py-6 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${
                  i > 1 ? "border-t hairline lg:border-t-0" : ""
                } ${i > 0 ? "lg:border-l lg:pl-6 hairline" : ""} ${i % 2 === 1 ? "border-l hairline" : ""}`}
              >
                <dt>
                  <Label className="text-ivory-400">{item.label}</Label>
                </dt>
                <dd className="mt-1.5 font-mono text-sm tracking-wide text-ivory-100">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
