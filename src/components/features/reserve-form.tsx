"use client";

import { useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitForm } from "@/lib/forms";
import type { UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function ReserveForm({
  copy,
  formErrors,
  endpoint,
}: {
  copy: UiStrings["reserve"];
  formErrors: UiStrings["form"]["errors"];
  endpoint: string;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState(copy.timeSlots[1] ?? copy.timeSlots[0] ?? "");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState(copy.seatingOptions[0] ?? "");
  const [occasion, setOccasion] = useState(copy.occasionOptions[0] ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await submitForm(
      {
        kind: "reserve",
        input: {
          date,
          timeSlot,
          guests,
          seating,
          occasion,
          name,
          phone,
          email,
          notes,
          company,
        },
      },
      endpoint,
    );
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error === "invalid" ? formErrors.required : formErrors.invalidPhone);
      return;
    }
    setReference(res.reference ?? "R-BAKERY");
  };

  if (reference) {
    return (
      <div className="rounded-3xl border-2 border-primary/30 bg-card p-6 text-center shadow-md sm:p-8">
        <div className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
          <Icon name="calendar-check" className="size-7" />
        </div>
        <h2 className="mt-4 font-heading text-2xl font-bold">{copy.successTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{copy.successMessage}</p>
        <div className="mt-5 inline-block rounded-2xl bg-surface px-6 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {copy.referenceLabel}
          </p>
          <p className="mt-0.5 font-heading text-2xl font-bold text-primary">{reference}</p>
        </div>
        <p className="mt-4 text-sm font-medium">
          {date} · {timeSlot} · {guests} guests · {seating}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setReference(null)}
          className="mt-6 rounded-full"
        >
          {copy.bookAnotherCta}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border-2 border-border bg-card p-5 shadow-sm sm:p-7"
    >
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="reserve-date">{copy.dateLabel}</Label>
          <Input
            id="reserve-date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="mt-1.5"
          />
        </div>
        <div>
          <Label>{copy.guestsLabel}</Label>
          <div className="mt-1.5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(copy.guestRange.min, g - 1))}
              aria-label="Decrease guests"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface hover:bg-accent"
            >
              <Icon name="minus" className="size-4" />
            </button>
            <span className="min-w-8 text-center font-heading text-lg font-bold">{guests}</span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(copy.guestRange.max, g + 1))}
              aria-label="Increase guests"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface hover:bg-accent"
            >
              <Icon name="plus" className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div>
        <Label>{copy.timeLabel}</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {copy.timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTimeSlot(slot)}
              className={cn(
                "min-h-10 rounded-full border px-4 text-sm font-bold transition-colors",
                timeSlot === slot
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-foreground hover:border-primary/40",
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="reserve-seating">{copy.seatingLabel}</Label>
          <select
            id="reserve-seating"
            value={seating}
            onChange={(e) => setSeating(e.target.value)}
            className="mt-1.5 flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
          >
            {copy.seatingOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="reserve-occasion">{copy.occasionLabel}</Label>
          <select
            id="reserve-occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="mt-1.5 flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
          >
            {copy.occasionOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="reserve-name">{copy.nameLabel}</Label>
          <Input
            id="reserve-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="reserve-phone">{copy.phoneLabel}</Label>
          <Input
            id="reserve-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="reserve-email">{copy.emailLabel}</Label>
        <Input
          id="reserve-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="reserve-notes">{copy.notesLabel}</Label>
        <Textarea
          id="reserve-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={copy.notesPlaceholder}
          rows={3}
          className="mt-1.5"
        />
      </div>

      {error ? <p className="text-sm font-semibold text-destructive">{error}</p> : null}

      <Button type="submit" disabled={submitting} size="lg" className="w-full rounded-full">
        <Icon name="calendar-check" className="size-4" />
        {submitting ? copy.submittingCta : copy.submitCta}
      </Button>
    </form>
  );
}
