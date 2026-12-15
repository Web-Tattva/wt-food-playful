import Link from "next/link";

import { DeliveryPartnerButtons } from "@/components/features/delivery-partner-buttons";
import {
  HandDrawnUnderline,
  SparkleDoodle,
  StaticSteamDoodle,
  WavyDivider,
} from "@/components/illustrations/bakery-doodles";
import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Container } from "@/components/primitives/container";
import { Heading } from "@/components/primitives/heading";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function HeroPlayful({
  id,
  hero,
  partners,
  externalLabel,
}: SectionBaseProps & {
  hero: Site["pages"]["home"]["hero"];
  partners: Site["deliveryPartners"];
  externalLabel: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative overflow-hidden bg-surface pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <SparkleDoodle className="pointer-events-none absolute top-10 right-12 hidden size-10 text-primary/20 lg:block" />
      <SparkleDoodle className="pointer-events-none absolute bottom-16 left-8 hidden size-7 text-secondary-foreground/20 md:block" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            {hero.eyebrow ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-4 py-1.5 text-xs font-bold tracking-wide text-primary shadow-sm">
                <Icon name="sparkles" className="size-3.5" />
                {hero.eyebrow}
              </p>
            ) : null}

            <div className="relative">
              <Heading id={`${id}-heading`} level={1} size="xl" className="text-balance">
                {hero.title}
              </Heading>
              <HandDrawnUnderline className="mt-2 h-3 w-48 text-primary/70 sm:w-64" />
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.subtitle}
            </p>

            {hero.highlights.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {hero.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold shadow-sm"
                  >
                    <Icon name="check" className="size-3.5 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="rounded-full px-7 shadow-md">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </Button>
              {hero.secondaryCta ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-2 bg-card px-6"
                >
                  <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
                </Button>
              ) : null}
            </div>

            <DeliveryPartnerButtons
              partners={partners}
              externalLabel={externalLabel}
              className="pt-1"
            />
          </div>

          {hero.image ? (
            <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="relative overflow-hidden rounded-[2rem] border-4 border-card bg-card shadow-lg">
                <Image
                  image={hero.image}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                {/* Rising Lottie steam overlay (poster falls back to static SVG steam) */}
                <HeavyEffect
                  effect="lottie"
                  props={{ kind: "steam", loop: true, className: "size-24 sm:size-28" }}
                  poster={
                    <StaticSteamDoodle className="size-16 text-white/85 drop-shadow-sm" />
                  }
                  className="pointer-events-none absolute top-4 right-5"
                />
              </div>

              {hero.stickerLabel ? (
                <div className="absolute -bottom-3 -left-2 -rotate-3 rounded-2xl border-2 border-primary/30 bg-secondary px-4 py-2 font-heading text-sm font-bold text-secondary-foreground shadow-md sm:-left-5">
                  {hero.stickerLabel}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>

      <WavyDivider className="mt-10 h-5 w-full text-primary" />
    </section>
  );
}
