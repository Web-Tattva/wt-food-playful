import type { Metadata } from "next";

import { OffersSection } from "@/components/sections/offers-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getOffers, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("offers")]);
  return pageMetadata(site, { path: "/offers", title: page.seo.title, description: page.seo.description });
}

export default async function OffersPage() {
  const [site, page, offers, shared] = await Promise.all([
    getSite(),
    getPage("offers"),
    getOffers(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/offers" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          offersGrid: (ctx) => <OffersSection {...ctx} offers={offers} ui={site.ui.offers} />,
        }}
      />
    </>
  );
}
