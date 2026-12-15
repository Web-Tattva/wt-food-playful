import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { QrMenuSection } from "@/components/sections/qr-menu-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getMenu, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("qrMenu")]);
  return pageMetadata(site, { path: "/qr-menu", title: page.seo.title, description: page.seo.description });
}

export default async function QrMenuPage() {
  const [site, page, menu, shared] = await Promise.all([
    getSite(),
    getPage("qrMenu"),
    getMenu(),
    sharedSections(),
  ]);

  return (
    <>
      <div className="print:hidden">
        <PageHeader
          title={page.header.title}
          subtitle={page.header.subtitle}
          breadcrumbs={[
            { name: site.ui.home, path: "/" },
            { name: page.header.title, path: "/qr-menu" },
          ]}
          breadcrumbLabel={site.ui.breadcrumb}
        />
      </div>
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          qrMenuSheet: (ctx) => (
            <QrMenuSection
              {...ctx}
              businessName={site.business.name}
              tagline={site.business.tagline}
              menuUrl={`${site.url}/menu`}
              menu={menu}
              ui={{ qrMenu: site.ui.qrMenu, menu: site.ui.menu }}
            />
          ),
        }}
      />
    </>
  );
}
