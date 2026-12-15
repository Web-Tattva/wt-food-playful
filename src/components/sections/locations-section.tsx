import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { Location, SectionCopy, UiStrings } from "@/lib/schema";
import { directionsHref, formatHours, telHref } from "@/lib/site-utils";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

export function LocationsSection({
  id,
  tone,
  copy,
  locations,
  ui,
}: SectionBaseProps & {
  copy?: SectionCopy;
  locations: Location[];
  ui: Pick<UiStrings, "locations" | "days" | "getDirections" | "externalLinkSuffix">;
}) {
  if (!locations.length) return null;

  return (
    <Section id={id} tone={tone} aria-labelledby={copy ? `${id}-heading` : undefined}>
      <Container className="space-y-8">
        {copy ? <SectionHeader copy={copy} headingId={`${id}-heading`} /> : null}
        <div className="grid gap-6 md:grid-cols-2">
          {locations.map((loc) => (
            <article
              key={loc.slug}
              className="flex flex-col justify-between rounded-3xl border-2 border-border bg-card p-6 shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold">{loc.name}</h3>
                  {loc.isPrimary ? (
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                      {ui.locations.primaryBadge}
                    </span>
                  ) : null}
                </div>

                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Icon name="map-pin" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    {loc.address}, {loc.locality}, {loc.city} {loc.pincode}
                  </span>
                </p>

                {loc.seatingCapacity ? (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="users" className="size-4 shrink-0 text-primary" />
                    <span>
                      <strong className="font-semibold text-foreground">
                        {ui.locations.seatingPrefix}
                      </strong>{" "}
                      {loc.seatingCapacity}
                    </span>
                  </p>
                ) : null}

                <div className="rounded-2xl bg-surface p-3.5 text-xs">
                  <p className="font-bold uppercase tracking-wider text-muted-foreground">
                    {ui.locations.hoursTitle}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {formatHours(loc.hours, ui.days).map((line) => (
                      <li key={line.days} className="flex justify-between gap-2 font-medium">
                        <span>{line.days}</span>
                        <span>{line.time}</span>
                      </li>
                    ))}
                  </ul>
                  {loc.hoursNote ? (
                    <p className="mt-2 text-muted-foreground">{loc.hoursNote}</p>
                  ) : null}
                </div>

                {loc.features.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {loc.features.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-semibold"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4">
                <a
                  href={telHref(loc.phone)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground hover:opacity-95"
                >
                  <Icon name="phone" className="size-4" />
                  {ui.locations.callBranch}
                </a>
                <a
                  href={directionsHref(loc.geo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-sm font-bold hover:bg-accent"
                >
                  <Icon name="navigation" className="size-4" />
                  {ui.getDirections}
                  <span className="sr-only">{ui.externalLinkSuffix}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
