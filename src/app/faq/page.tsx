import type { Metadata } from "next";

import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { FaqList } from "@/components/sections/faq-list";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getFaqs, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("faq")]);
  return pageMetadata(site, { path: "/faq", title: page.seo.title, description: page.seo.description });
}

export default async function FaqPage() {
  const [site, page, faqs, shared] = await Promise.all([
    getSite(),
    getPage("faq"),
    getFaqs(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/faq" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          faqList: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone}>
              <Container>
                <FaqList faqs={faqs} headingLevel={2} />
              </Container>
            </Section>
          ),
        }}
      />
    </>
  );
}
