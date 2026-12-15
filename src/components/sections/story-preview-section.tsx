import Link from "next/link";

import { Container } from "@/components/primitives/container";
import { Heading } from "@/components/primitives/heading";
import { Icon } from "@/components/primitives/icon";
import { Image } from "@/components/primitives/image";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function StoryPreviewSection({
  id,
  tone,
  story,
}: SectionBaseProps & {
  story: Site["blocks"]["storyPreview"];
}) {
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {story.image ? (
            <div className="overflow-hidden rounded-3xl border-4 border-card bg-card shadow-md lg:col-span-5">
              <Image
                image={story.image}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          ) : null}

          <div className="space-y-4 lg:col-span-7">
            {story.eyebrow ? (
              <p className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                {story.eyebrow}
              </p>
            ) : null}
            <Heading id={`${id}-heading`} level={2} size="lg">
              {story.title}
            </Heading>
            <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-2">
              <Button asChild variant="outline" size="lg" className="rounded-full border-2">
                <Link href={story.cta.href}>
                  {story.cta.label}
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
