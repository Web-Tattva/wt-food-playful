import { Heading } from "@/components/primitives/heading";
import type { SectionCopy } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function SectionHeader({
  copy,
  headingId,
  align = "left",
  className,
}: {
  copy: SectionCopy;
  headingId: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-2",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {copy.eyebrow ? (
        <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
          {copy.eyebrow}
        </p>
      ) : null}
      <Heading id={headingId} level={2} size="lg">
        {copy.title}
      </Heading>
      {copy.subtitle ? (
        <p className="text-base text-muted-foreground sm:text-lg">{copy.subtitle}</p>
      ) : null}
    </div>
  );
}
