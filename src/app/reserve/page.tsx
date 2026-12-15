import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ReserveSection } from "@/components/sections/reserve-section";
import { getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("reserve")]);
  return pageMetadata(site, { path: "/reserve", title: page.seo.title, description: page.seo.description });
}

export default async function ReservePage() {
  const [site, page, shared] = await Promise.all([
    getSite(),
    getPage("reserve"),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/reserve" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          reserveForm: (ctx) => (
            <ReserveSection
              {...ctx}
              reserveCopy={site.ui.reserve}
              formErrors={site.ui.form.errors}
              endpoint={site.forms.endpoint}
              perksTitle={page.perksTitle}
              perks={page.perks}
            />
          ),
        }}
      />
    </>
  );
}
