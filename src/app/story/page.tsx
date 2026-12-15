import type { Metadata } from "next";

import { Container } from "@/components/primitives/container";
import { Heading } from "@/components/primitives/heading";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { SectionHeader } from "@/components/sections/section-header";
import { TeamGrid } from "@/components/sections/team-grid";
import { ValuesGrid } from "@/components/sections/values-grid";
import { getPage, getSite, getTeam } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("story")]);
  return pageMetadata(site, { path: "/story", title: page.seo.title, description: page.seo.description });
}

export default async function StoryPage() {
  const [site, page, team, shared] = await Promise.all([
    getSite(),
    getPage("story"),
    getTeam(),
    sharedSections(),
  ]);

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title, path: "/story" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          storyContent: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
              <Container>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-4 lg:col-span-7">
                    <Heading id={`${ctx.id}-heading`} level={2} size="lg">
                      {page.story.title}
                    </Heading>
                    <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
                      {page.story.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                  {page.story.image ? (
                    <div className="overflow-hidden rounded-3xl border-4 border-card bg-card shadow-md lg:col-span-5">
                      <Image
                        image={page.story.image}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </Container>
            </Section>
          ),
          values: (ctx) => (
            <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
              <Container className="space-y-8">
                <SectionHeader copy={page.values} headingId={`${ctx.id}-heading`} />
                <ValuesGrid items={page.values.items} />
              </Container>
            </Section>
          ),
          team: (ctx) =>
            team.length ? (
              <Section id={ctx.id} tone={ctx.tone} aria-labelledby={`${ctx.id}-heading`}>
                <Container className="space-y-8">
                  <SectionHeader copy={page.team} headingId={`${ctx.id}-heading`} />
                  <TeamGrid team={team} sampleLabel={site.ui.sampleBadge} />
                </Container>
              </Section>
            ) : null,
        }}
      />
    </>
  );
}
