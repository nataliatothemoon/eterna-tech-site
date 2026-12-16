import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { problems } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Homepage Problems — dark archive plate + equal stacked stakes.
 * No founder story; no tool links; no scroll-reveal on the stakes.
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

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-16">
        <div className="lg:col-span-5">
          <Plate />
          <Figures className="mt-8 hidden lg:grid" />
        </div>

        <div className="lg:col-span-7">
          <ol className="space-y-0">
            {problems.items.map((item, i) => (
              <li key={item.id}>
                <Annotation item={item} index={i} />
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-2xl border-t border-ivory-50/12 pt-8 font-serif text-[clamp(1.1rem,1.5vw,1.3rem)] font-light leading-snug text-ivory-200">
            {problems.closing}
          </p>

          <Figures className="mt-10 grid lg:hidden" />
        </div>
      </div>
    </Section>
  );
}

function Plate() {
  return (
    <figure className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
      {/* Tools archive-plate frame: warm ink ground, no white slab */}
      <div className="relative border border-[#5a4a38]/50 bg-[#2a2218] p-1.5 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.9)] sm:p-[5px]">
        <div className="relative aspect-[1192/872] overflow-hidden bg-[#1a1510]">
          <Image
            src={problems.plate.src}
            alt={problems.plate.alt}
            width={problems.plate.width}
            height={problems.plate.height}
            sizes="(max-width: 1024px) 92vw, 40vw"
            className="size-full object-cover object-center"
            priority={false}
          />
        </div>
      </div>
      <figcaption className="text-label mt-4 text-ivory-400">{problems.plate.caption}</figcaption>
    </figure>
  );
}

function Figures({ className }: { className?: string }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-6 border-t border-ivory-50/12 pt-8",
        className,
      )}
    >
      {problems.figures.map((fig) => (
        <div key={fig.id}>
          <dt className="font-serif text-[clamp(2.4rem,4vw,3.25rem)] font-light leading-none tracking-[-0.03em] text-ivory-50">
            {fig.value}
          </dt>
          <dd className="mt-3 text-sm leading-snug text-ivory-300">{fig.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Annotation({
  item,
  index,
}: {
  item: (typeof problems.items)[number];
  index: number;
}) {
  return (
    <article className="border-t border-ivory-50/12 py-8 first:border-t-0 first:pt-0 sm:py-9">
      <div className="flex items-baseline gap-3">
        <Label className="text-sage-400">{String(index + 1).padStart(2, "0")}</Label>
        <span aria-hidden className="h-px flex-1 bg-ivory-50/12" />
      </div>
      <h3 className="mt-4 max-w-xl font-serif text-[clamp(1.45rem,2.1vw,1.85rem)] font-normal leading-snug tracking-[-0.01em] text-ivory-50 text-balance">
        {item.title}
      </h3>
      <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-ivory-200 sm:text-[1.1rem]">
        {item.body}
      </p>
    </article>
  );
}
