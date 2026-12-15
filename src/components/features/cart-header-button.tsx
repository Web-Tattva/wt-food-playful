"use client";

import { m } from "motion/react";

import { useMotionSettings } from "@/components/motion/motion-provider";
import { Icon } from "@/components/primitives/icon";

import { useCart } from "./cart-context";

export function CartHeaderButton({ label }: { label: string }) {
  const { totalCount, setDrawerOpen } = useCart();
  const { lite } = useMotionSettings();

  return (
    <m.button
      type="button"
      onClick={() => setDrawerOpen(true)}
      whileTap={lite ? undefined : { scale: 0.92 }}
      animate={totalCount > 0 && !lite ? { scale: [1, 1.06, 1] } : undefined}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
      className="relative inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
      aria-label={`${label} (${totalCount})`}
    >
      <Icon name="shopping-bag" className="size-4 text-primary" />
      <span className="hidden sm:inline">{label}</span>
      {totalCount > 0 ? (
        <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[11px] font-bold leading-none text-primary-foreground">
          {totalCount}
        </span>
      ) : null}
    </m.button>
  );
}
