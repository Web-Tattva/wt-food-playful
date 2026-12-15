import { QrMenuCard } from "@/components/features/qr-menu-card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import type { MenuData, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function QrMenuSection({
  id,
  tone,
  businessName,
  tagline,
  menuUrl,
  menu,
  ui,
}: SectionBaseProps & {
  businessName: string;
  tagline: string;
  menuUrl: string;
  menu: MenuData;
  ui: Pick<UiStrings, "qrMenu" | "menu">;
}) {
  return (
    <Section id={id} tone={tone} aria-label={ui.qrMenu.compactMenuTitle}>
      <Container className="space-y-10">
        <QrMenuCard
          businessName={businessName}
          tagline={tagline}
          menuUrl={menuUrl}
          copy={ui.qrMenu}
        />

        <div className="rounded-3xl border-2 border-border bg-card p-6 shadow-sm print:border">
          <h2 className="font-heading text-xl font-bold">{ui.qrMenu.compactMenuTitle}</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {menu.categories.map((cat) => {
              const catItems = menu.items.filter((i) => i.category === cat.slug);
              if (!catItems.length) return null;
              return (
                <div key={cat.slug} className="space-y-2">
                  <h3 className="border-b border-border pb-1 font-heading text-base font-bold text-primary">
                    {cat.name}
                  </h3>
                  <ul className="space-y-1.5 text-sm">
                    {catItems.map((item) => (
                      <li key={item.slug} className="flex items-baseline justify-between gap-2">
                        <span className="font-medium">{item.name}</span>
                        <span className="shrink-0 font-bold">
                          {ui.menu.currencySymbol}
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
