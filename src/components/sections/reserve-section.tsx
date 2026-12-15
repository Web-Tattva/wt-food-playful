import { ReserveForm } from "@/components/features/reserve-form";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import type { UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

export function ReserveSection({
  id,
  tone,
  reserveCopy,
  formErrors,
  endpoint,
  perksTitle,
  perks,
}: SectionBaseProps & {
  reserveCopy: UiStrings["reserve"];
  formErrors: UiStrings["form"]["errors"];
  endpoint: string;
  perksTitle: string;
  perks: string[];
}) {
  return (
    <Section id={id} tone={tone} aria-label={perksTitle}>
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReserveForm copy={reserveCopy} formErrors={formErrors} endpoint={endpoint} />
          </div>
          <aside className="rounded-3xl border-2 border-border bg-card p-6 shadow-sm lg:col-span-5">
            <h2 className="font-heading text-xl font-bold">{perksTitle}</h2>
            <ul className="mt-4 space-y-3">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <Icon name="circle-check" className="mt-0.5 size-4 shrink-0 text-success" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
