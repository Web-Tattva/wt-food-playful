import type { Metadata } from "next";

import { MenuBrowserSection } from "@/components/sections/menu-browser-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getMenu, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("menu")]);
  return pageMetadata(site, { path: "/menu", title: page.seo.title, description: page.seo.description });
}

export default async function MenuPage() {
  const [site, page, menu, shared] = await Promise.all([
    getSite(),
    getPage("menu"),
    getMenu(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/menu" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          menuBrowser: (ctx) => (
            <MenuBrowserSection
              {...ctx}
              menu={menu}
              ui={{
                dietary: site.ui.dietary,
                badges: site.ui.badges,
                menu: site.ui.menu,
                deliveryMode: site.ui.deliveryMode,
              }}
              partners={site.deliveryPartners}
              externalLabel={site.ui.externalLinkSuffix}
              closeLabel={site.ui.close}
            />
          ),
        }}
      />
    </>
  );
}
