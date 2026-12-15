"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { Icon } from "@/components/primitives/icon";
import type { Day, HoursEntry, UiStrings } from "@/lib/schema";

const WEEKDAY_TO_DAY: Record<string, Day> = {
  Mon: "Mo",
  Tue: "Tu",
  Wed: "We",
  Thu: "Th",
  Fri: "Fr",
  Sat: "Sa",
  Sun: "Su",
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function isOpenNow(hours: HoursEntry[], now: Date): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const day = WEEKDAY_TO_DAY[weekday];
  if (!day) return true;

  const mins = hour * 60 + minute;
  return hours.some(
    (entry) =>
      entry.days.includes(day) &&
      mins >= toMinutes(entry.opens) &&
      mins <= toMinutes(entry.closes),
  );
}

function subscribeMinute(cb: () => void) {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
}

/**
 * Checks opening hours in IST and shows a friendly banner when the bakehouse is currently closed.
 */
export function OpenStatusBanner({
  hours,
  copy,
  closeLabel,
}: {
  hours: HoursEntry[];
  copy: UiStrings["closedBanner"];
  closeLabel: string;
}) {
  const [dismissed, setDismissed] = useState(false);
  const closed = useSyncExternalStore(
    subscribeMinute,
    () => !isOpenNow(hours, new Date()),
    () => false,
  );

  if (!closed || dismissed) return null;

  return (
    <div
      role="status"
      className="border-b border-primary/20 bg-secondary text-secondary-foreground"
    >
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-2 px-gutter py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2 font-medium">
          <Icon name="clock" className="size-4 shrink-0 text-primary" />
          <span>
            <strong className="font-bold">{copy.closedPrefix}:</strong> {copy.closedMessage}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/menu"
            className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
          >
            {copy.orderCta}
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={closeLabel}
            className="inline-flex size-7 items-center justify-center rounded-full hover:bg-background/50"
          >
            <Icon name="x" className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
