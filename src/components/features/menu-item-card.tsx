"use client";

import { m } from "motion/react";
import { useState } from "react";

import { HeavyEffect } from "@/components/motion/heavy-effect";
import { useMotionSettings } from "@/components/motion/motion-provider";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import type { MenuItem, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { DietaryMarker } from "./dietary-marker";
import { MenuBadges } from "./menu-badges";

export function MenuItemCard({
  item,
  ui,
  onQuickView,
}: {
  item: MenuItem;
  ui: Pick<UiStrings, "dietary" | "badges" | "menu">;
  onQuickView: (item: MenuItem) => void;
}) {
  const { addItem } = useCart();
  const { lite } = useMotionSettings();
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant = item.variants?.[0];
  const displayPrice = defaultVariant ? defaultVariant.price : item.price;

  const handleAdd = () => {
    if (!item.available) return;
    addItem({
      slug: item.slug,
      name: item.name,
      variantLabel: defaultVariant?.label,
      price: displayPrice,
      imageSrc: item.image.src,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <m.article
      whileHover={lite ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-border bg-card shadow-sm transition-shadow hover:border-primary/40 hover:shadow-md"
    >
      <button
        type="button"
        onClick={() => onQuickView(item)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-muted text-left focus-visible:outline-none"
        aria-label={`${ui.menu.quickView}: ${item.name}`}
      >
        <Image
          image={item.image}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-background/95 px-2 py-1 shadow-sm">
          <DietaryMarker type={item.dietary} labels={ui.dietary} />
        </div>
        {!item.available ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/75">
            <span className="rounded-full bg-foreground px-3 py-1 text-xs font-bold text-background">
              {ui.menu.unavailableLabel}
            </span>
          </div>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <MenuBadges tags={item.tags} labels={ui.badges} className="mb-2" />

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-bold leading-snug">
            <button
              type="button"
              onClick={() => onQuickView(item)}
              className="text-left hover:text-primary"
            >
              {item.name}
            </button>
          </h3>
          <span className="shrink-0 font-heading text-lg font-bold text-primary">
            {ui.menu.currencySymbol}
            {displayPrice}
          </span>
        </div>

        {item.unit ? (
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            {defaultVariant ? defaultVariant.label : item.unit}
          </p>
        ) : null}

        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
          {item.description}
        </p>

        <div className="mt-4 flex items-center gap-2 pt-2">
          <m.button
            type="button"
            disabled={!item.available}
            onClick={handleAdd}
            whileTap={lite ? undefined : { scale: 0.92 }}
            animate={justAdded && !lite ? { scale: [1, 1.08, 1] } : undefined}
            transition={{ type: "spring", stiffness: 500, damping: 18 }}
            className={cn(
              "relative inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-bold transition-colors",
              item.available
                ? justAdded
                  ? "bg-success text-white"
                  : "bg-primary text-primary-foreground hover:opacity-95"
                : "cursor-not-allowed bg-muted text-muted-foreground",
            )}
          >
            {justAdded ? (
              <>
                <Icon name="check" className="size-4" />
                <span>{ui.menu.addedLabel}</span>
                {!lite ? (
                  <HeavyEffect
                    effect="lottie"
                    props={{ kind: "sprinkles", loop: false, className: "size-16" }}
                    poster={null}
                    className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2"
                  />
                ) : null}
              </>
            ) : (
              <>
                <Icon name="plus" className="size-4" />
                <span>{ui.menu.addToCart}</span>
              </>
            )}
          </m.button>

          <button
            type="button"
            onClick={() => onQuickView(item)}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-border bg-surface px-3.5 text-xs font-bold text-foreground hover:bg-accent"
          >
            {ui.menu.quickView}
          </button>
        </div>
      </div>
    </m.article>
  );
}
