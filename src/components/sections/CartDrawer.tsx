"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart, selectTotal, selectCount, type CartLine } from "@/store/cart";
import { formatINR } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

const DELIVERY_AREAS = [
  "RS Puram",
  "Race Course",
  "Peelamedu",
  "Saravanampatti",
  "Ganapathy",
  "Saibaba Colony",
  "Avinashi Road",
  "Kovaipudur",
  "Other",
];

function buildOrderMessage(
  lines: CartLine[],
  total: number,
  deliveryArea: string,
  preferredDeliveryDate: string,
): string {
  const items = lines
    .map(
      (line) =>
        `- ${line.qty}x ${line.name}${line.weight ? ` (${line.weight})` : ""} - ${formatINR(line.priceINR * line.qty)}`,
    )
    .join("\n");
  return `Hi ${site.name}! I'd like to place a 100% Eggless order:\n${items}\nTotal: ${formatINR(total)}\nDelivery Area: ${deliveryArea}\nPreferred Date: ${preferredDeliveryDate}`;
}

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const deliveryArea = useCart((s) => s.deliveryArea);
  const otherDeliveryArea = useCart((s) => s.otherDeliveryArea);
  const preferredDeliveryDate = useCart((s) => s.preferredDeliveryDate);
  const setDeliveryArea = useCart((s) => s.setDeliveryArea);
  const setOtherDeliveryArea = useCart((s) => s.setOtherDeliveryArea);
  const setPreferredDeliveryDate = useCart((s) => s.setPreferredDeliveryDate);
  const openCart = useCart((s) => s.openCart);
  const closeCart = useCart((s) => s.closeCart);
  const total = useCart(selectTotal);
  const count = useCart(selectCount);
  const [dateError, setDateError] = useState("");

  const checkoutArea =
    deliveryArea === "Other" ? otherDeliveryArea.trim() : deliveryArea;
  const canCheckout = Boolean(checkoutArea && preferredDeliveryDate);

  function completeOrder() {
    const selectedDate = new Date(`${preferredDeliveryDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setDateError("Choose today or a future delivery date.");
      return;
    }

    setDateError("");
    const checkoutUrl = whatsappLink(
      buildOrderMessage(lines, total, checkoutArea, preferredDeliveryDate),
    );
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => (o ? openCart() : closeCart())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-drawer bg-[var(--scrim)] backdrop-blur-sm data-[state=open]:animate-fade-in" />
        <Dialog.Content
          className="fixed inset-y-0 right-0 z-drawer flex w-full max-w-md flex-col bg-surface shadow-lg transition-transform duration-slow ease-entrance data-[state=closed]:translate-x-full data-[state=open]:translate-x-0"
          aria-describedby={undefined}
        >
          <header className="flex items-center justify-between border-b border-border px-6 py-5">
            <Dialog.Title className="font-display text-xl font-medium text-text">
              Your Box{count > 0 ? ` · ${count}` : ""}
            </Dialog.Title>
            <Dialog.Close
              className="grid size-11 place-items-center rounded-sm text-text-secondary hover:bg-bg-warm"
              aria-label="Close cart"
            >
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </header>

          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <span className="font-display text-5xl text-accent/30" aria-hidden>
                ✦
              </span>
              <p className="font-display text-2xl text-text">Your box is empty</p>
              <p className="measure-tight text-sm text-text-secondary">
                Explore our signatures and add something worth the occasion.
              </p>
              <Dialog.Close asChild>
                <Link href="/menu" className={buttonVariants({ variant: "primary" })}>
                  Explore the Menu
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-start gap-4 py-5">
                    <div className="flex-1">
                      <p className="font-display text-lg leading-snug text-text">{l.name}</p>
                      <p className="text-sm tabular-nums text-text-secondary">
                        {formatINR(l.priceINR)}
                        {l.weight ? ` / ${l.weight}` : ""}
                      </p>
                      <div className="mt-3 inline-flex items-center rounded-sm border border-border">
                        <button
                          onClick={() => setQty(l.id, l.qty - 1)}
                          className="grid size-9 place-items-center text-text-secondary hover:bg-bg-warm"
                          aria-label={`Decrease ${l.name} quantity`}
                        >
                          <Minus className="size-4" aria-hidden />
                        </button>
                        <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">
                          {l.qty}
                        </span>
                        <button
                          onClick={() => setQty(l.id, l.qty + 1)}
                          className="grid size-9 place-items-center text-text-secondary hover:bg-bg-warm"
                          aria-label={`Increase ${l.name} quantity`}
                        >
                          <Plus className="size-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <span className="font-display text-lg tabular-nums text-text">
                        {formatINR(l.priceINR * l.qty)}
                      </span>
                      <button
                        onClick={() => remove(l.id)}
                        className="grid size-9 place-items-center rounded-sm text-text-muted hover:text-danger"
                        aria-label={`Remove ${l.name}`}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="grid gap-3 border-t border-border px-6 py-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="delivery-area" className="text-sm font-semibold text-text">
                    Coimbatore area
                  </label>
                  <select
                    id="delivery-area"
                    required
                    value={deliveryArea}
                    onChange={(event) => setDeliveryArea(event.target.value)}
                    className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
                  >
                    <option value="">Select an area</option>
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                {deliveryArea === "Other" && (
                  <div className="flex flex-col gap-1">
                    <label htmlFor="other-delivery-area" className="text-sm font-semibold text-text">
                      Your locality
                    </label>
                    <input
                      id="other-delivery-area"
                      required
                      value={otherDeliveryArea}
                      onChange={(event) => setOtherDeliveryArea(event.target.value)}
                      className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
                    />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <label htmlFor="preferred-delivery-date" className="text-sm font-semibold text-text">
                    Preferred delivery date
                  </label>
                  <input
                    id="preferred-delivery-date"
                    type="date"
                    required
                    value={preferredDeliveryDate}
                    onChange={(event) => {
                      setDateError("");
                      setPreferredDeliveryDate(event.target.value);
                    }}
                    className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
                  />
                </div>
                {dateError && (
                  <p className="text-xs text-danger" role="alert">{dateError}</p>
                )}
              </div>

              <footer className="border-t border-border px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Subtotal</span>
                  <span className="font-display text-2xl tabular-nums text-text">
                    {formatINR(total)}
                  </span>
                </div>
                <p className="mb-4 text-xs text-text-muted">
                  Prices are indicative. We confirm the final quote and delivery on WhatsApp.
                </p>
                <button
                  type="button"
                  disabled={!canCheckout}
                  onClick={completeOrder}
                  className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "w-full disabled:pointer-events-none disabled:opacity-40" })}
                >
                  Complete Order on WhatsApp
                </button>
                {!canCheckout && (
                  <p className="mt-2 text-center text-xs text-text-muted" aria-live="polite">
                    Select a delivery area and date to continue.
                  </p>
                )}
                <button
                  onClick={clear}
                className="mt-3 min-h-11 w-full text-center text-xs text-text-muted underline-offset-4 hover:underline"
                >
                  Clear box
                </button>
              </footer>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
