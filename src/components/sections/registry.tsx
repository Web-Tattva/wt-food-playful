/**
 * Section registry: lets site.json reorder sections per page.
 *
 * Every page lists its sections, in order, in site.json `pages.<page>.sections`.
 * A page builds a map of key -> render function and hands it to <SectionList>.
 * SectionList alternates the background tone (default / surface) by position.
 */
import { Fragment, type ReactNode } from "react";

import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import {
  getFaqs,
  getFeaturedMenu,
  getGallery,
  getLocations,
  getOffers,
  getSite,
  getStats,
  getTestimonials,
  getTrustBadges,
} from "@/lib/data";
import type { SharedSectionKey } from "@/lib/schema";

import { CtaBand } from "./cta-band";
import { FaqList } from "./faq-list";
import { FeaturedMenuSection } from "./featured-menu-section";
import { GalleryGrid } from "./gallery-grid";
import { LocationsSection } from "./locations-section";
import { OffersSection } from "./offers-section";
import { SectionHeader } from "./section-header";
import { StatsBand } from "./stats-band";
import { StoryPreviewSection } from "./story-preview-section";
import { Testimonials } from "./testimonials";
import { TrustBadges } from "./trust-badges";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

export async function sharedSections(): Promise<Record<SharedSectionKey, SectionRender>> {
  const [site, featuredMenu, offers, locations, badges, stats, testimonials, gallery, faqs] =
    await Promise.all([
      getSite(),
      getFeaturedMenu(),
      getOffers(),
      getLocations(),
      getTrustBadges(),
      getStats(),
      getTestimonials(),
      getGallery(),
      getFaqs(),
    ]);

  const { ui, blocks } = site;

  return {
    trustBadges: (ctx) => <TrustBadges {...ctx} copy={blocks.trustBadges} badges={badges} />,
    featuredMenu: (ctx) => (
      <FeaturedMenuSection
        {...ctx}
        copy={blocks.featuredMenu}
        items={featuredMenu}
        ui={{ dietary: ui.dietary, badges: ui.badges, menu: ui.menu }}
        closeLabel={ui.close}
        viewFullHref="/menu"
      />
    ),
    offersBand: (ctx) => (
      <OffersSection {...ctx} copy={blocks.offersBand} offers={offers} ui={ui.offers} />
    ),
    storyPreview: (ctx) => <StoryPreviewSection {...ctx} story={blocks.storyPreview} />,
    stats: (ctx) =>
      stats.length ? (
        <Section id={ctx.id} tone={ctx.tone} className="bg-primary text-primary-foreground">
          <Container>
            <StatsBand stats={stats} title={blocks.stats.title} />
          </Container>
        </Section>
      ) : null,
    testimonials: (ctx) =>
      testimonials.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-8">
            <SectionHeader copy={blocks.testimonials} headingId={`${ctx.id}-heading`} />
            <Testimonials testimonials={testimonials} sampleLabel={ui.sampleBadge} />
          </Container>
        </Section>
      ) : null,
    galleryPreview: (ctx) =>
      gallery.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-8">
            <SectionHeader copy={blocks.galleryPreview} headingId={`${ctx.id}-heading`} />
            <GalleryGrid items={gallery.slice(0, 6)} closeLabel={ui.close} />
          </Container>
        </Section>
      ) : null,
    locationsPreview: (ctx) => (
      <LocationsSection
        {...ctx}
        copy={blocks.locationsPreview}
        locations={locations}
        ui={{
          locations: ui.locations,
          days: ui.days,
          getDirections: ui.getDirections,
          externalLinkSuffix: ui.externalLinkSuffix,
        }}
      />
    ),
    faq: (ctx) =>
      faqs.length ? (
        <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
          <Container className="space-y-8">
            <SectionHeader copy={blocks.faq} headingId={`${ctx.id}-heading`} align="center" />
            <FaqList faqs={faqs} />
          </Container>
        </Section>
      ) : null,
    cta: (ctx) => (
      <Section id={ctx.id} tone={ctx.tone}>
        <Container>
          <CtaBand
            title={blocks.cta.title}
            subtitle={blocks.cta.subtitle}
            primary={blocks.cta.primary}
            secondary={blocks.cta.secondary}
            externalLabel={ui.externalLinkSuffix}
          />
        </Container>
      </Section>
    ),
  };
}
