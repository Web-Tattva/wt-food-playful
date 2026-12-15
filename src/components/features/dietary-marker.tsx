import type { DietaryType, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * Indian FSSAI-style dietary indicator (veg green dot, non-veg triangle, eggless pill).
 */
export function DietaryMarker({
  type,
  labels,
  showLabel = false,
  className,
}: {
  type: DietaryType;
  labels: UiStrings["dietary"];
  showLabel?: boolean;
  className?: string;
}) {
  const isNonVeg = type === "non-veg";
  const boxClass = isNonVeg
    ? "border-red-700 dark:border-red-400"
    : "border-emerald-700 dark:border-emerald-400";

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        className={cn(
          "inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border-2 bg-card",
          boxClass,
        )}
        aria-label={showLabel ? undefined : labels[type]}
        title={labels[type]}
      >
        {isNonVeg ? (
          <span
            className="size-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-red-700 dark:border-b-red-400"
            aria-hidden="true"
          />
        ) : (
          <span
            className="size-2 rounded-full bg-emerald-700 dark:bg-emerald-400"
            aria-hidden="true"
          />
        )}
      </span>
      {showLabel ? (
        <span className="text-xs font-semibold text-muted-foreground">{labels[type]}</span>
      ) : null}
    </span>
  );
}
