"use client";

import { useMemo, useState } from "react";

import { useCart } from "@/components/features/cart-context";
import { DeliveryPartnerButtons } from "@/components/features/delivery-partner-buttons";
import { DeliveryPickupToggle } from "@/components/features/delivery-pickup-toggle";
import { MenuItemCard } from "@/components/features/menu-item-card";
import { MenuItemModal } from "@/components/features/menu-item-modal";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MENU_TAGS,
  type DietaryType,
  type MenuData,
  type MenuItem,
  type MenuTag,
  type Site,
  type UiStrings,
} from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

export function MenuBrowserSection({
  id,
  tone,
  menu,
  ui,
  partners,
  externalLabel,
  closeLabel,
}: SectionBaseProps & {
  menu: MenuData;
  ui: Pick<UiStrings, "dietary" | "badges" | "menu" | "deliveryMode">;
  partners: Site["deliveryPartners"];
  externalLabel: string;
  closeLabel: string;
}) {
  const { deliveryMode, setDeliveryMode } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<"all" | DietaryType>("all");
  const [tagFilter, setTagFilter] = useState<"all" | MenuTag>("all");
  const [search, setSearch] = useState("");
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menu.items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter) return false;
      if (tagFilter !== "all" && !item.tags.includes(tagFilter)) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menu.items, selectedCategory, dietaryFilter, tagFilter, search]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setDietaryFilter("all");
    setTagFilter("all");
    setSearch("");
  };

  return (
    <Section id={id} tone={tone} aria-label={ui.menu.allCategories}>
      <Container className="space-y-6">
        {/* Top order mode + delivery partner bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <DeliveryPickupToggle
              mode={deliveryMode}
              onChange={setDeliveryMode}
              copy={ui.deliveryMode}
            />
            <span className="text-xs font-medium text-muted-foreground">
              {deliveryMode === "delivery"
                ? ui.deliveryMode.deliveryNote
                : ui.deliveryMode.pickupNote}
            </span>
          </div>
          <DeliveryPartnerButtons partners={partners} externalLabel={externalLabel} />
        </div>

        {/* Sticky category tabs + search + dietary/tag filters */}
        <div className="sticky top-16 z-20 -mx-gutter border-y border-border bg-background/95 px-gutter py-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-colors",
                  selectedCategory === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/40",
                )}
              >
                {ui.menu.allCategories}
              </button>
              {menu.categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-colors",
                    selectedCategory === cat.slug
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40",
                  )}
                >
                  <Icon name={cat.icon} className="size-4" />
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-56 flex-1 sm:max-w-xs">
                <Icon
                  name="search"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={ui.menu.searchPlaceholder}
                  className="rounded-full pl-9"
                  aria-label={ui.menu.searchPlaceholder}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "eggless", "veg", "non-veg"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDietaryFilter(d)}
                    className={cn(
                      "min-h-9 rounded-full border px-3 text-xs font-bold transition-colors",
                      dietaryFilter === d
                        ? "border-primary bg-accent text-accent-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {ui.dietary[d]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTagFilter("all")}
                  className={cn(
                    "min-h-9 rounded-full border px-3 text-xs font-bold transition-colors",
                    tagFilter === "all"
                      ? "border-primary bg-secondary text-secondary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {ui.menu.allTags}
                </button>
                {MENU_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setTagFilter(tag)}
                    className={cn(
                      "min-h-9 rounded-full border px-3 text-xs font-bold transition-colors",
                      tagFilter === tag
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {ui.badges[tag]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-border bg-surface p-10 text-center">
            <Icon name="search" className="mx-auto size-10 text-muted-foreground" />
            <h2 className="mt-3 font-heading text-xl font-bold">{ui.menu.emptyTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{ui.menu.emptySubtitle}</p>
            <Button type="button" onClick={resetFilters} className="mt-4 rounded-full">
              {ui.menu.resetFilters}
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.slug} item={item} ui={ui} onQuickView={setActiveItem} />
            ))}
          </div>
        )}
      </Container>

      <MenuItemModal
        item={activeItem}
        ui={ui}
        closeLabel={closeLabel}
        onClose={() => setActiveItem(null)}
      />
    </Section>
  );
}
