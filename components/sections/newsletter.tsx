import { Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Label } from "@/components/ui/label";
import { newsletter } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * There is intentionally no form: the site has no backend and collects no
 * data. The call to action opens the visitor’s own email client. When a
 * mailing-list provider is chosen, replace this with a proper form
 * (see README, “Adding a mailing list”).
 */
export function Newsletter() {
  const href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(newsletter.subject)}&body=${encodeURIComponent(newsletter.message)}`;

  return (
    <Section id="follow" labelledBy="follow-title" className="bg-ink-900">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgba(52,80,63,0.28),transparent_60%)]"
      />
      <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-4">
              <Label className="text-sage-400">{newsletter.index}</Label>
              <span aria-hidden className="h-px w-10 bg-ivory-50/25" />
              <Label>{newsletter.eyebrow}</Label>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <h2
              id="follow-title"
              className="text-display mt-8 text-[clamp(2.2rem,5.4vw,4.6rem)] text-ivory-50 text-balance"
            >
              {newsletter.title}
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory-300 sm:text-lg">{newsletter.body}</p>
          </Reveal>
        </div>

        <Reveal delay={240} className="lg:col-span-5">
          <a
            href={href}
            className="group flex items-center justify-between gap-6 border border-ivory-50 bg-ivory-50 px-6 py-5 text-ink-950 transition-colors duration-500 hover:border-sage-300 hover:bg-sage-300"
          >
            <span className="text-label">{newsletter.cta}</span>
            <Mail aria-hidden className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </a>
          <p className="mt-5 text-sm leading-relaxed text-ivory-400">{newsletter.note}</p>
          <p className="text-label mt-3 text-ivory-500">We never ask for health information</p>
        </Reveal>
      </div>
    </Section>
  );
}
