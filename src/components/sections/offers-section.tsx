"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import type { Offer, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function OffersSection({
  id,
  tone,
  copy,
  offers,
  ui,
}: SectionBaseProps & {
  copy?: SectionCopy;
  offers: Offer[];
  ui: UiStrings["offers"];
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!offers.length) return null;

  const copyCode = async (offer: Offer) => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopiedId(offer.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <Section id={id} tone={tone} aria-labelledby={copy ? `${id}-heading` : undefined}>
      <Container className="space-y-8">
        {copy ? <SectionHeader copy={copy} headingId={`${id}-heading`} /> : null}
        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col overflow-hidden rounded-3xl border-2 border-dashed border-primary/35 bg-card shadow-sm"
            >
              {offer.image ? (
                <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                  <Image
                    image={offer.image}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    <Icon name="percent" className="size-3.5" />
                    {offer.discountLabel}
                  </span>
                  {offer.badge ? (
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-secondary-foreground">
                      {offer.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-heading text-xl font-bold leading-snug">{offer.title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{offer.subtitle}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface px-3.5 py-2.5 text-xs">
                  <code className="font-heading text-sm font-bold tracking-wider text-primary">
                    {offer.code}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyCode(offer)}
                    className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1 text-xs font-bold shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95"
                  >
                    <Icon name={copiedId === offer.id ? "check" : "copy"} className="size-3.5" />
                    {copiedId === offer.id ? ui.copiedCode : ui.copyCode}
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {ui.validUntilPrefix} {offer.validUntil}
                  </span>
                  {offer.minOrder ? (
                    <span>
                      {ui.minOrderPrefix} {offer.minOrder}
                    </span>
                  ) : null}
                </div>

                <Button asChild variant="outline" className="mt-4 rounded-full border-2">
                  <Link href="/menu">{ui.orderNowCta}</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
