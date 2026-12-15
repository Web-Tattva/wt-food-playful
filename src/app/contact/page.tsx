import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ContactDetails } from "@/components/sections/contact-details";
import { MapSection } from "@/components/sections/map-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { SectionHeader } from "@/components/sections/section-header";
import { getLegalPages, getPage, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("contact")]);
  return pageMetadata(site, { path: "/contact", title: page.seo.title, description: page.seo.description });
}

export default async function ContactPage() {
  const [site, page, legalPages, shared] = await Promise.all([
    getSite(),
    getPage("contact"),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/contact" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          contactMain: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone}>
              <Container>
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-7">
                    <SectionHeader copy={page.form} headingId={`${ctx.id}-form`} />
                    <ContactForm
                      copy={site.ui.form}
                      privacy={{
                        label: site.ui.cookie.policyLink,
                        href: privacy ? `/legal/${privacy.slug}` : null,
                      }}
                      services={page.inquiryTopics.map((topic) => ({
                        value: topic,
                        label: topic,
                      }))}
                      endpoint={site.forms.endpoint}
                    />
                  </div>
                  <div className="space-y-6 lg:col-span-5">
                    <SectionHeader copy={page.info} headingId={`${ctx.id}-info`} />
                    <ContactDetails site={site} />
                  </div>
                </div>
              </Container>
            </Section>
          ),
          map: (ctx) => <MapSection {...ctx} copy={page.map} site={site} />,
        }}
      />
    </>
  );
}
