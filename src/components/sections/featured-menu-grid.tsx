"use client";

import { useState } from "react";

import { MenuItemCard } from "@/components/features/menu-item-card";
import { MenuItemModal } from "@/components/features/menu-item-modal";
import type { MenuItem, UiStrings } from "@/lib/schema";

export function FeaturedMenuGrid({
  items,
  ui,
  closeLabel,
}: {
  items: MenuItem[];
  ui: Pick<UiStrings, "dietary" | "badges" | "menu">;
  closeLabel: string;
}) {
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MenuItemCard key={item.slug} item={item} ui={ui} onQuickView={setActiveItem} />
        ))}
      </div>
      <MenuItemModal
        item={activeItem}
        ui={ui}
        closeLabel={closeLabel}
        onClose={() => setActiveItem(null)}
      />
    </>
  );
}
