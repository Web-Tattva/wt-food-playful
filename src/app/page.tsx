import type { Metadata } from "next";

import { HeroPlayful } from "@/components/sections/hero-playful";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("home")]);
  return pageMetadata(site, { path: "/", title: page.seo.title, description: page.seo.description, absoluteTitle: true });
}

export default async function HomePage() {
  const [site, page, shared] = await Promise.all([
    getSite(),
    getPage("home"),
    sharedSections(),
  ]);

  return (
    <SectionList
      order={page.sections}
      sections={{
        ...shared,
        hero: (ctx) => (
          <HeroPlayful
            {...ctx}
            hero={page.hero}
            partners={site.deliveryPartners}
            externalLabel={site.ui.externalLinkSuffix}
          />
        ),
      }}
    />
  );
}
