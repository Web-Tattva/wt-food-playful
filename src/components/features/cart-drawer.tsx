"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UiStrings } from "@/lib/schema";

import { useCart } from "./cart-context";
import { DeliveryPickupToggle } from "./delivery-pickup-toggle";

export function CartDrawer({
  whatsappNumber,
  copy,
  deliveryCopy,
  currencySymbol,
  closeLabel,
}: {
  whatsappNumber: string;
  copy: UiStrings["cart"];
  deliveryCopy: UiStrings["deliveryMode"];
  currencySymbol: string;
  closeLabel: string;
}) {
  const {
    items,
    subtotal,
    deliveryMode,
    setDeliveryMode,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressOrTime, setAddressOrTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const formatPrice = (n: number) => `${currencySymbol}${n.toLocaleString("en-IN")}`;

  const buildOrderMessage = () => {
    const lines = [
      copy.whatsappGreeting,
      "",
      ...items.map((item) => {
        const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
        const note = item.note ? ` [Note: ${item.note}]` : "";
        return `• ${item.quantity}x ${item.name}${variant} — ${formatPrice(item.price * item.quantity)}${note}`;
      }),
      "",
      `Mode: ${deliveryMode === "delivery" ? deliveryCopy.delivery : deliveryCopy.pickup}`,
      `${copy.subtotalLabel}: ${formatPrice(subtotal)}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      deliveryMode === "delivery"
        ? `Address: ${addressOrTime.trim()}`
        : `Pickup Time: ${addressOrTime.trim()}`,
    ];
    return lines.join("\n");
  };

  const validateAndBuild = () => {
    if (!name.trim() || !phone.trim() || !addressOrTime.trim()) {
      setError(copy.validationError);
      return null;
    }
    setError(null);
    return buildOrderMessage();
  };

  const handleWhatsappOrder = () => {
    const msg = validateAndBuild();
    if (!msg) return;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    const msg = validateAndBuild();
    if (!msg) return;
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={copy.title}>
      <div
        className="fixed inset-0 bg-foreground/40"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-lg">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Icon name="shopping-bag" className="size-5 text-primary" />
            <h2 className="font-heading text-lg font-bold">{copy.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label={closeLabel}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-muted"
          >
            <Icon name="x" className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <div className="space-y-2">
            <DeliveryPickupToggle
              mode={deliveryMode}
              onChange={(m) => {
                setDeliveryMode(m);
                setError(null);
              }}
              copy={deliveryCopy}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              {deliveryMode === "delivery" ? deliveryCopy.deliveryNote : deliveryCopy.pickupNote}
            </p>
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
              <Icon name="cookie" className="mx-auto size-10 text-primary" />
              <h3 className="mt-3 font-heading text-lg font-bold">{copy.emptyTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{copy.emptySubtitle}</p>
              <Button asChild className="mt-4 rounded-full">
                <Link href="/menu" onClick={() => setDrawerOpen(false)}>
                  {copy.browseMenuCta}
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-3 shadow-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-sm font-bold leading-snug">{item.name}</p>
                      {item.variantLabel ? (
                        <p className="text-xs text-muted-foreground">{item.variantLabel}</p>
                      ) : null}
                      {item.note ? (
                        <p className="mt-0.5 text-xs italic text-primary">“{item.note}”</p>
                      ) : null}
                      <p className="mt-1 text-sm font-bold text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-muted hover:bg-accent"
                      >
                        <Icon name="minus" className="size-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-muted hover:bg-accent"
                      >
                        <Icon name="plus" className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label="Remove item"
                        className="ml-1 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Icon name="trash-2" className="size-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-surface p-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{copy.packagingLabel}</span>
                  <span className="font-semibold text-success">{copy.packagingFeeText}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between border-t border-border pt-2 text-base font-bold">
                  <span>{copy.subtotalLabel}</span>
                  <span className="text-primary">{formatPrice(subtotal)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <Label htmlFor="cart-name">{copy.customerNameLabel}</Label>
                  <Input
                    id="cart-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.customerNamePlaceholder}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cart-phone">{copy.customerPhoneLabel}</Label>
                  <Input
                    id="cart-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.customerPhonePlaceholder}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cart-location">
                    {deliveryMode === "delivery" ? copy.addressLabel : copy.pickupTimeLabel}
                  </Label>
                  <Input
                    id="cart-location"
                    value={addressOrTime}
                    onChange={(e) => setAddressOrTime(e.target.value)}
                    placeholder={
                      deliveryMode === "delivery"
                        ? copy.addressPlaceholder
                        : copy.pickupTimePlaceholder
                    }
                    className="mt-1"
                  />
                </div>
                {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}
              </div>
            </>
          )}
        </div>

        {items.length > 0 ? (
          <div className="space-y-2 border-t border-border bg-card px-5 py-4">
            <Button
              type="button"
              onClick={handleWhatsappOrder}
              className="w-full rounded-full bg-whatsapp text-whatsapp-foreground hover:opacity-95"
              size="lg"
            >
              <Icon name="message" className="size-4" />
              {copy.orderWhatsappCta}
            </Button>
            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="flex-1 rounded-full"
              >
                <Icon name="copy" className="size-3.5" />
                {copied ? copy.copiedLabel : copy.copySummaryCta}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="rounded-full text-muted-foreground"
              >
                {copy.clearCart}
              </Button>
            </div>
            <p className="text-center text-[11px] text-muted-foreground">{copy.orderReadyNote}</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
