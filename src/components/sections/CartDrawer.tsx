"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart, selectTotal, selectCount, type CartLine } from "@/store/cart";
import { formatINR } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

function buildOrderMessage(lines: CartLine[], total: number): string {
  const items = lines
    .map((l) => `• ${l.name} × ${l.qty} — ${formatINR(l.priceINR * l.qty)}`)
    .join("\n");
  return `Hello ${site.name}! I'd like to order:\n${items}\n\nTotal: ${formatINR(total)}\n\n(Sent from cakesy.in — please confirm availability & delivery.)`;
}

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const openCart = useCart((s) => s.openCart);
  const closeCart = useCart((s) => s.closeCart);
  const total = useCart(selectTotal);
  const count = useCart(selectCount);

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
              Your box{count > 0 ? ` · ${count}` : ""}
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
                <a
                  href={whatsappLink(buildOrderMessage(lines, total))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "w-full" })}
                >
                  Order on WhatsApp
                </a>
                <button
                  onClick={clear}
                  className="mt-3 w-full text-center text-xs text-text-muted underline-offset-4 hover:underline"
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
