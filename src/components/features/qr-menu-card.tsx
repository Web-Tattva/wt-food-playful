"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UiStrings } from "@/lib/schema";

export function QrMenuCard({
  businessName,
  tagline,
  menuUrl,
  copy,
}: {
  businessName: string;
  tagline: string;
  menuUrl: string;
  copy: UiStrings["qrMenu"];
}) {
  const [tableNo, setTableNo] = useState("");
  const [qrSvg, setQrSvg] = useState<string>("");

  const targetUrl = tableNo.trim()
    ? `${menuUrl}?table=${encodeURIComponent(tableNo.trim())}`
    : menuUrl;

  useEffect(() => {
    let active = true;
    QRCode.toString(targetUrl, {
      type: "svg",
      margin: 1,
      width: 240,
      color: { dark: "#1f1612", light: "#ffffff" },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        // ignore QR generation errors
      });
    return () => {
      active = false;
    };
  }, [targetUrl]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-border bg-surface p-4 print:hidden">
        <div className="min-w-56 flex-1">
          <Label htmlFor="qr-table">{copy.tableLabel}</Label>
          <Input
            id="qr-table"
            value={tableNo}
            onChange={(e) => setTableNo(e.target.value)}
            placeholder={copy.tablePlaceholder}
            className="mt-1.5 bg-background"
          />
        </div>
        <Button type="button" onClick={() => window.print()} size="lg" className="rounded-full">
          <Icon name="printer" className="size-4" />
          {copy.printCta}
        </Button>
      </div>

      <div className="mx-auto max-w-md rounded-3xl border-4 border-primary/30 bg-card p-8 text-center shadow-md print:border-2 print:shadow-none">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">{businessName}</p>
        <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>

        {tableNo.trim() ? (
          <div className="mt-4 inline-block rounded-full bg-secondary px-4 py-1 text-sm font-bold text-secondary-foreground">
            {tableNo.trim()}
          </div>
        ) : null}

        <div
          className="mx-auto my-6 flex size-56 items-center justify-center rounded-2xl border-2 border-border bg-white p-3"
          dangerouslySetInnerHTML={{ __html: qrSvg }}
          aria-label={copy.scanPrompt}
        />

        <p className="font-heading text-lg font-bold">{copy.scanPrompt}</p>
        <p className="mt-2 break-all text-xs text-muted-foreground">
          {copy.menuLinkLabel}: {targetUrl}
        </p>
      </div>
    </div>
  );
}
