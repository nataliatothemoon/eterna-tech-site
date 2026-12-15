import { Mark, Wordmark } from "./logo";
import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { footer } from "@/lib/content";
import { getNav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink-900 pb-10 pt-20 sm:pt-24">
      {/* Oversized wordmark, cropped like an archival stamp */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-serif text-[27vw] font-light leading-[0.8] tracking-[0.08em] text-ivory-50/3 translate-y-[30%]"
      >
        ETERNA
      </div>

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 text-ivory-50" aria-label="ETERNA, back to top">
              <Mark className="size-8" />
              <Wordmark className="text-xl" />
            </a>
            <p className="mt-6 max-w-sm font-serif text-xl font-light leading-snug text-ivory-300">
              AI is the enabler. Knowledge is the foundation.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <Label className="text-ivory-500">Sections</Label>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {getNav().map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory-300 transition-colors duration-300 hover:text-ivory-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#follow"
                  className="text-sm text-ivory-300 transition-colors duration-300 hover:text-ivory-50"
                >
                  Follow
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <Label className="text-ivory-500">Contact</Label>
            <p className="mt-5 text-sm text-ivory-300">
              <a
                href={`mailto:${site.contactEmail}`}
                className="underline decoration-ivory-50/20 underline-offset-4 transition-colors hover:text-ivory-50 hover:decoration-ivory-50/60"
              >
                {site.contactEmail}
              </a>
            </p>
            <p className="mt-2 text-sm text-ivory-500">{site.domain}</p>
          </div>
        </div>

        <div className="mt-16 border-t hairline pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-ivory-500">{footer.disclaimer}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Label className="text-ivory-500">
              © {year} {site.company}. All rights reserved.
            </Label>
            <Label className="text-ivory-500">No health information is collected on this site</Label>
          </div>
        </div>
      </Container>
    </footer>
  );
}
