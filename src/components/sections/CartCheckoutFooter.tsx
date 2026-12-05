"use client";

import { buttonVariants } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";
import { useCart } from "@/store/cart";

interface CartCheckoutFooterProps {
  subtotal: number;
  total: number;
  deliveryFee: number | undefined;
  canCheckout: boolean;
  onWhatsApp: () => void;
  onOnline: () => void;
}

export function CartCheckoutFooter({
  subtotal,
  total,
  deliveryFee,
  canCheckout,
  onWhatsApp,
  onOnline,
}: CartCheckoutFooterProps) {
  const clear = useCart((state) => state.clear);
  const deliveryPincode = useCart((state) => state.deliveryPincode);

  return (
    <footer className="border-t border-border px-6 py-5">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm text-text-secondary">Subtotal</span>
        <span className="text-sm tabular-nums text-text">{formatINR(subtotal)}</span>
      </div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm text-text-secondary">Delivery</span>
        <span className="text-sm tabular-nums text-text">
          {deliveryFee === undefined ? "To be confirmed" : formatINR(deliveryFee)}
        </span>
      </div>
      <div className="mb-3 flex items-center justify-between border-t border-border pt-3">
        <span className="text-sm font-semibold text-text">Total</span>
        <span className="font-display text-2xl tabular-nums text-text">{formatINR(total)}</span>
      </div>
      <p className="mb-4 text-xs text-text-muted">
        Prices are indicative. We confirm the final quote and delivery on WhatsApp.
      </p>
      <button
        type="button"
        disabled={!canCheckout || deliveryFee === undefined}
        onClick={onOnline}
        className={buttonVariants({ variant: "primary", size: "lg", pill: true, className: "w-full disabled:pointer-events-none disabled:opacity-40" })}
      >
        Pay Online &amp; Confirm Instantly
      </button>
      <button
        type="button"
        disabled={!canCheckout}
        onClick={onWhatsApp}
        className={buttonVariants({ variant: "whatsapp", size: "md", pill: true, className: "mt-2 w-full disabled:pointer-events-none disabled:opacity-40" })}
      >
        Book via WhatsApp (Pay on Confirmation)
      </button>
      {!canCheckout && (
        <p className="mt-2 text-center text-xs text-text-muted" aria-live="polite">
          Select a delivery area and date to continue.
        </p>
      )}
      {deliveryFee === undefined && deliveryPincode.length === 6 && (
        <p className="mt-2 text-center text-xs text-text-muted">
          Online payment is available for listed pincodes only; use WhatsApp to check other areas.
        </p>
      )}
      <button
        onClick={clear}
        className="mt-3 min-h-11 w-full text-center text-xs text-text-muted underline-offset-4 hover:underline"
      >
        Clear box
      </button>
    </footer>
  );
}
