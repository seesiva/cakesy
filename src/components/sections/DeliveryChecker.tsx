"use client";

import { getDeliveryZone } from "@/lib/delivery";
import { whatsappLink, site } from "@/lib/site";

interface DeliveryCheckerProps {
  id: string;
  pincode: string;
  onPincodeChange: (pincode: string) => void;
}

export function DeliveryChecker({
  id,
  pincode,
  onPincodeChange,
}: DeliveryCheckerProps) {
  const normalized = pincode.trim();
  const zone = getDeliveryZone(normalized);
  const isComplete = /^\d{6}$/.test(normalized);

  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-text">
        Check delivery by pincode
      </label>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={6}
        pattern="[0-9]{6}"
        value={pincode}
        onChange={(event) => onPincodeChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
        className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
        aria-describedby={`${id}-result`}
      />
      <p id={`${id}-result`} className="text-xs text-text-secondary" aria-live="polite">
        {zone
          ? zone.feeINR === 0
            ? `Free delivery to ${zone.locality}.`
            : `Delivery to ${zone.locality}: ₹${zone.feeINR}.`
          : isComplete
            ? `This pincode needs a delivery check. `
            : "Enter a 6-digit Coimbatore pincode to check delivery."}
        {isComplete && !zone && (
          <a
            href={whatsappLink(`Hello ${site.name}! Can you confirm delivery availability for pincode ${normalized}?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-text underline underline-offset-2"
          >
            Ask us on WhatsApp
          </a>
        )}
      </p>
    </div>
  );
}
