import { Icon } from "@/components/primitives/icon";
import type { MenuTag, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

const TAG_STYLES: Record<MenuTag, string> = {
  bestseller: "bg-secondary text-secondary-foreground border-border",
  spicy: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-200 dark:border-red-800/50",
  new: "bg-accent text-accent-foreground border-primary/25",
  "chefs-special": "bg-primary/10 text-primary border-primary/25",
  "sugar-free": "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800/50",
};

export function MenuBadges({
  tags,
  labels,
  className,
}: {
  tags: MenuTag[];
  labels: UiStrings["badges"];
  className?: string;
}) {
  if (!tags.length) return null;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {tags.map((tag) => (
        <span
          key={tag}
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
            TAG_STYLES[tag],
          )}
        >
          {tag === "spicy" ? <Icon name="flame" className="size-3" /> : null}
          {tag === "bestseller" ? <Icon name="star" className="size-3" /> : null}
          {tag === "new" ? <Icon name="sparkles" className="size-3" /> : null}
          {labels[tag]}
        </span>
      ))}
    </div>
  );
}
