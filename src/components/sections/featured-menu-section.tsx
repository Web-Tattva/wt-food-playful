import Link from "next/link";

import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import type { MenuItem, SectionCopy, UiStrings } from "@/lib/schema";

import { FeaturedMenuGrid } from "./featured-menu-grid";
import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function FeaturedMenuSection({
  id,
  tone,
  copy,
  items,
  ui,
  closeLabel,
  viewFullHref,
}: SectionBaseProps & {
  copy: SectionCopy;
  items: MenuItem[];
  ui: Pick<UiStrings, "dietary" | "badges" | "menu">;
  closeLabel: string;
  viewFullHref?: string;
}) {
  if (!items.length) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader copy={copy} headingId={`${id}-heading`} />
          {viewFullHref ? (
            <Button asChild variant="outline" className="rounded-full border-2">
              <Link href={viewFullHref}>
                {ui.menu.viewFullMenu}
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </Button>
          ) : null}
        </div>

        <FeaturedMenuGrid items={items} ui={ui} closeLabel={closeLabel} />
      </Container>
    </Section>
  );
}
