import { Icon } from "@/components/primitives/icon";
import type { Site } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function DeliveryPartnerButtons({
  partners,
  externalLabel,
  className,
}: {
  partners: Site["deliveryPartners"];
  externalLabel: string;
  className?: string;
}) {
  if (!partners.swiggy && !partners.zomato) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {partners.swiggy ? (
        <a
          href={partners.swiggy.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-bold text-orange-900 transition-transform hover:-translate-y-0.5 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-950/60 dark:text-orange-100"
        >
          <Icon name="bike" className="size-4" />
          <span>{partners.swiggy.label}</span>
          <Icon name="external-link" className="size-3.5 opacity-70" />
          <span className="sr-only">{externalLabel}</span>
        </a>
      ) : null}
      {partners.zomato ? (
        <a
          href={partners.zomato.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-900 transition-transform hover:-translate-y-0.5 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100"
        >
          <Icon name="utensils-crossed" className="size-4" />
          <span>{partners.zomato.label}</span>
          <Icon name="external-link" className="size-3.5 opacity-70" />
          <span className="sr-only">{externalLabel}</span>
        </a>
      ) : null}
    </div>
  );
}
