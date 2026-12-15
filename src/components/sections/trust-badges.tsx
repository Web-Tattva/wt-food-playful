import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, TrustBadge } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function TrustBadges({
  id,
  tone,
  copy,
  badges,
}: SectionBaseProps & {
  copy: SectionCopy;
  badges: TrustBadge[];
}) {
  if (!badges.length) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="space-y-8">
        <SectionHeader copy={copy} headingId={`${id}-heading`} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="rounded-2xl border-2 border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Icon name={badge.icon} className="size-5" />
              </div>
              <h3 className="mt-3 font-heading text-base font-bold">{badge.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{badge.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
