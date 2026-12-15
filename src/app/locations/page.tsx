import type { Metadata } from "next";

import { LocationsSection } from "@/components/sections/locations-section";
import { MapSection } from "@/components/sections/map-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getLocations, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("locations")]);
  return pageMetadata(site, { path: "/locations", title: page.seo.title, description: page.seo.description });
}

export default async function LocationsPage() {
  const [site, page, locations, shared] = await Promise.all([
    getSite(),
    getPage("locations"),
    getLocations(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/locations" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          locationsGrid: (ctx) => (
            <LocationsSection
              {...ctx}
              locations={locations}
              ui={{
                locations: site.ui.locations,
                days: site.ui.days,
                getDirections: site.ui.getDirections,
                externalLinkSuffix: site.ui.externalLinkSuffix,
              }}
            />
          ),
          map: (ctx) => <MapSection {...ctx} copy={page.map} site={site} />,
        }}
      />
    </>
  );
}
