import type { Metadata } from "next";

import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getGallery, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("gallery")]);
  return pageMetadata(site, { path: "/gallery", title: page.seo.title, description: page.seo.description });
}

export default async function GalleryPage() {
  const [site, page, gallery, shared] = await Promise.all([
    getSite(),
    getPage("gallery"),
    getGallery(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/gallery" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          galleryGrid: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone}>
              <Container>
                <GalleryGrid items={gallery} closeLabel={site.ui.close} />
              </Container>
            </Section>
          ),
        }}
      />
    </>
  );
}
