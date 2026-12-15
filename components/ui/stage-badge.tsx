import { stages, type StageId } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Marks the maturity of a project. Every initiative must carry one so that
 * nothing reads as a finished product.
 */
export function StageBadge({ stage, className }: { stage: StageId; className?: string }) {
  return (
    <span
      className={cn(
        "text-label inline-flex items-center gap-2 border border-brass-400/40 px-2.5 py-1 text-brass-400",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brass-400" />
      {stages[stage].label}
    </span>
  );
}
