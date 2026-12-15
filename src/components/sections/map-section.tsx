import { MapEmbed } from "@/components/features/map-embed";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import type { SectionCopy, Site } from "@/lib/schema";
import { directionsHref, mapEmbedSrc } from "@/lib/site-utils";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function MapSection({
  id,
  tone,
  copy,
  site,
}: SectionBaseProps & {
  copy: SectionCopy;
  site: Site;
}) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container className="space-y-6">
        <SectionHeader copy={copy} headingId={`${id}-heading`} />
        <MapEmbed
          src={mapEmbedSrc(site)}
          title={site.ui.map.iframeTitle}
          loadLabel={site.ui.map.load}
          note={site.ui.map.note}
          directionsHref={directionsHref(site)}
          directionsLabel={site.ui.getDirections}
          externalLabel={site.ui.externalLinkSuffix}
        />
      </Container>
    </Section>
  );
}
