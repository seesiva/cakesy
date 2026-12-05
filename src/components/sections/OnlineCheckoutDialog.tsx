"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { CartLine } from "@/store/cart";
import { OnlineCheckoutForm } from "./OnlineCheckoutForm";

interface OnlineCheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: () => void;
  lines: CartLine[];
  savedPincode: string;
  preferredDate: string;
}

export function OnlineCheckoutDialog({
  open,
  onOpenChange,
  onComplete,
  lines,
  savedPincode,
  preferredDate,
}: OnlineCheckoutDialogProps) {
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && paymentConfirmed) onComplete();
    onOpenChange(nextOpen);
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-modal bg-[var(--scrim)] backdrop-blur-sm data-[state=open]:animate-fade-in" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-modal max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg bg-surface p-6 shadow-lg"
          aria-describedby="online-checkout-description"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl text-text">
                {paymentConfirmed ? "Payment confirmed" : "Secure online checkout"}
              </Dialog.Title>
              <Dialog.Description id="online-checkout-description" className="mt-2 text-sm text-text-secondary">
                {paymentConfirmed
                  ? "Your payment was verified. Cakesy will follow up about your delivery."
                  : "Your order total is calculated securely before payment."}
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="grid size-11 shrink-0 place-items-center rounded-sm text-text-secondary hover:bg-bg-warm"
              aria-label="Close online checkout"
            >
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>

          {paymentConfirmed ? (
            <div className="mt-6 grid gap-4">
              <p role="status" className="text-sm text-text">
                Your online payment is verified and your order is confirmed.
              </p>
              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                className={buttonVariants({ variant: "primary", size: "lg", pill: true })}
              >
                Continue
              </button>
            </div>
          ) : (
            <OnlineCheckoutForm
              lines={lines}
              savedPincode={savedPincode}
              preferredDate={preferredDate}
              onPaymentConfirmed={() => setPaymentConfirmed(true)}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
