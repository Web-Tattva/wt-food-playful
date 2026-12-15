"use client";

import { Icon } from "@/components/primitives/icon";
import type { UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

export type DeliveryMode = "delivery" | "pickup";

export function DeliveryPickupToggle({
  mode,
  onChange,
  copy,
  className,
}: {
  mode: DeliveryMode;
  onChange: (mode: DeliveryMode) => void;
  copy: UiStrings["deliveryMode"];
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={`${copy.delivery} / ${copy.pickup}`}
      className={cn(
        "inline-grid grid-cols-2 rounded-full border border-border bg-muted p-1",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange("delivery")}
        aria-pressed={mode === "delivery"}
        className={cn(
          "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-bold transition-all",
          mode === "delivery"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Icon name="bike" className="size-4" />
        {copy.delivery}
      </button>
      <button
        type="button"
        onClick={() => onChange("pickup")}
        aria-pressed={mode === "pickup"}
        className={cn(
          "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-bold transition-all",
          mode === "pickup"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Icon name="store" className="size-4" />
        {copy.pickup}
      </button>
    </div>
  );
}
