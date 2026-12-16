import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { ProblemsAtlas } from "@/components/visuals/problems-atlas";
import { problems } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Homepage Problems — image-led archive band.
 * Annotations around a botanical plate (scientific-atlas inspo).
 * No scroll-reveal on the stakes; no founder story; no tool links.
 */
export function Problems() {
  const [a, b, c] = problems.items;

  return (
    <Section id="problems" labelledBy="problems-title" className="bg-ink-900 py-24 sm:py-28 lg:py-32">
      <SectionHeader
        id="problems-title"
        index={problems.index}
        eyebrow={problems.eyebrow}
        title={problems.title}
        className="max-w-3xl"
      />

      {/* Mobile: plate then stacked annotations */}
      <div className="mt-12 lg:hidden">
        <Plate />
        <ol className="mt-10">
          {problems.items.map((item, i) => (
            <li key={item.id}>
              <Annotation item={item} index={i} />
            </li>
          ))}
        </ol>
      </div>

      {/* Desktop: annotations flank the plate; third sits under it */}
      <div className="mt-16 hidden lg:block">
        <div className="grid grid-cols-12 items-center gap-x-8 xl:gap-x-12">
          <div className="col-span-3">
            <Annotation item={a} index={0} align="right" />
          </div>
          <div className="relative col-span-6">
            <Plate />
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 size-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M2 30 H18" stroke="#9db3a1" strokeOpacity="0.4" strokeWidth="0.3" />
              <path d="M98 30 H82" stroke="#9db3a1" strokeOpacity="0.4" strokeWidth="0.3" />
              <path d="M50 92 V78" stroke="#9db3a1" strokeOpacity="0.4" strokeWidth="0.3" />
            </svg>
          </div>
          <div className="col-span-3">
            <Annotation item={b} index={1} align="left" />
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-xl border-t border-ivory-50/12 pt-10 text-center">
          <Annotation item={c} index={2} align="center" />
        </div>
      </div>
    </Section>
  );
}

function Plate() {
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden border border-ivory-50/12 bg-ink-950">
        <ProblemsAtlas className="pointer-events-none absolute inset-0 size-full opacity-75" />
        <Image
          src={problems.plate.src}
          alt={problems.plate.alt}
          width={problems.plate.width}
          height={problems.plate.height}
          sizes="(max-width: 1024px) 90vw, 40vw"
          className="relative z-[1] size-full object-contain object-center p-6 saturate-[0.9] sm:p-8"
          priority={false}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_40%,transparent_30%,rgba(6,8,7,0.7)_100%)]"
        />
      </div>
      <figcaption className="text-label mt-4 text-center text-ivory-400">
        {problems.plate.caption}
      </figcaption>
    </figure>
  );
}

function Annotation({
  item,
  index,
  align = "left",
}: {
  item: (typeof problems.items)[number];
  index: number;
  align?: "left" | "right" | "center";
}) {
  return (
    <article
      className={cn(
        "border-t border-ivory-50/12 py-7 first:border-t-0 first:pt-0 sm:py-8 lg:border-t-0 lg:py-0",
        align === "right" && "lg:text-right",
        align === "center" && "lg:text-center",
      )}
    >
      <div
        className={cn(
          "flex items-baseline gap-3",
          align === "right" && "lg:flex-row-reverse",
          align === "center" && "lg:justify-center",
        )}
      >
        <Label className="text-sage-400">{String(index + 1).padStart(2, "0")}</Label>
        <span aria-hidden className="h-px flex-1 bg-ivory-50/12 lg:hidden" />
      </div>
      <h3
        className={cn(
          "mt-3 font-serif text-[clamp(1.25rem,1.7vw,1.55rem)] font-normal leading-snug tracking-[-0.01em] text-ivory-50 text-balance",
          align === "right" && "lg:ml-auto",
          align === "center" && "lg:mx-auto",
        )}
      >
        {item.title}
      </h3>
      <p
        className={cn(
          "mt-3 text-[0.92rem] leading-relaxed text-ivory-200 sm:text-[0.95rem]",
          align === "right" && "lg:ml-auto lg:max-w-[16.5rem]",
          align === "left" && "lg:max-w-[16.5rem]",
          align === "center" && "lg:mx-auto lg:max-w-lg",
        )}
      >
        {item.body}
      </p>
    </article>
  );
}
