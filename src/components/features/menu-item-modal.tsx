"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MenuItem, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useCart } from "./cart-context";
import { DietaryMarker } from "./dietary-marker";
import { MenuBadges } from "./menu-badges";

function MenuItemModalBody({
  item,
  ui,
  closeLabel,
  onClose,
}: {
  item: MenuItem;
  ui: Pick<UiStrings, "dietary" | "badges" | "menu">;
  closeLabel: string;
  onClose: () => void;
}) {
  const { addItem, setDrawerOpen } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const variants = item.variants?.length ? item.variants : undefined;
  const activeVariant = variants ? variants[variantIdx] ?? variants[0] : undefined;
  const unitPrice = activeVariant ? activeVariant.price : item.price;

  const handleAdd = () => {
    addItem({
      slug: item.slug,
      name: item.name,
      variantLabel: activeVariant?.label,
      price: unitPrice,
      quantity: qty,
      note: note.trim() || undefined,
      imageSrc: item.image.src,
    });
    onClose();
    setDrawerOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="fixed inset-0 bg-foreground/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-border bg-card shadow-lg">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm hover:bg-muted"
        >
          <Icon name="x" className="size-4" />
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
          <Image
            image={item.image}
            sizes="(max-width: 640px) 100vw, 512px"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <DietaryMarker type={item.dietary} labels={ui.dietary} showLabel />
            <MenuBadges tags={item.tags} labels={ui.badges} />
          </div>

          <div className="flex items-start justify-between gap-3">
            <h2 id="quick-view-title" className="font-heading text-2xl font-bold">
              {item.name}
            </h2>
            <span className="font-heading text-2xl font-bold text-primary">
              {ui.menu.currencySymbol}
              {unitPrice * qty}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>

          {item.allergens.length > 0 ? (
            <p className="text-xs text-muted-foreground">
              <strong className="font-semibold text-foreground">{ui.menu.allergensLabel}:</strong>{" "}
              {item.allergens.join(", ")}
            </p>
          ) : null}

          {variants ? (
            <div className="space-y-2">
              <Label>{ui.menu.chooseOption}</Label>
              <div className="flex flex-wrap gap-2">
                {variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={cn(
                      "min-h-10 rounded-full border px-4 py-1.5 text-sm font-bold transition-colors",
                      variantIdx === idx
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface text-foreground hover:border-primary/50",
                    )}
                  >
                    {v.label} · {ui.menu.currencySymbol}
                    {v.price}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <Label htmlFor="quick-view-note">{ui.menu.specialNoteLabel}</Label>
            <Input
              id="quick-view-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={ui.menu.specialNotePlaceholder}
              className="mt-1.5"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full border border-border bg-muted p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex size-9 items-center justify-center rounded-full hover:bg-background"
              >
                <Icon name="minus" className="size-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex size-9 items-center justify-center rounded-full hover:bg-background"
              >
                <Icon name="plus" className="size-4" />
              </button>
            </div>

            <Button
              type="button"
              disabled={!item.available}
              onClick={handleAdd}
              size="lg"
              className="flex-1 rounded-full"
            >
              <Icon name="shopping-bag" className="size-4" />
              {item.available
                ? `${ui.menu.addToCart} · ${ui.menu.currencySymbol}${unitPrice * qty}`
                : ui.menu.unavailableLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MenuItemModal({
  item,
  ui,
  closeLabel,
  onClose,
}: {
  item: MenuItem | null;
  ui: Pick<UiStrings, "dietary" | "badges" | "menu">;
  closeLabel: string;
  onClose: () => void;
}) {
  if (!item) return null;
  return (
    <MenuItemModalBody
      key={item.slug}
      item={item}
      ui={ui}
      closeLabel={closeLabel}
      onClose={onClose}
    />
  );
}
