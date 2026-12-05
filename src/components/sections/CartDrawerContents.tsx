"use client";

import { useState } from "react";
import { CelebrationUpsells } from "./CelebrationUpsells";
import { CartCheckoutFooter } from "./CartCheckoutFooter";
import { CartDeliveryFields } from "./CartDeliveryFields";
import { CartItemsList } from "./CartItemsList";
import { OnlineCheckoutDialog } from "./OnlineCheckoutDialog";
import { getDeliveryZone } from "@/lib/delivery";
import { formatINR } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { useCart, selectTotal, type CartLine } from "@/store/cart";

function buildOrderMessage(
  lines: CartLine[],
  total: number,
  deliveryFee: number | undefined,
  area: string,
  pincode: string,
  date: string,
): string {
  const items = lines
    .map(
      (line) =>
        `- ${line.qty}x ${line.name}${line.weight ? ` (${line.weight})` : ""} - ${formatINR(line.priceINR * line.qty)}`,
    )
    .join("\n");
  const feeSummary =
    deliveryFee === undefined
      ? "Delivery Fee: To be confirmed"
      : `Delivery Fee: ${formatINR(deliveryFee)}`;
  const deliverySummary = pincode ? `${area} (${pincode})` : area;

  return `Hi ${site.name}! I'd like to place a 100% Eggless order:\n${items}\n${feeSummary}\nTotal: ${formatINR(total)}\nDelivery Area: ${deliverySummary}\nPreferred Date: ${date}`;
}

export function CartDrawerContents() {
  const lines = useCart((state) => state.lines);
  const deliveryArea = useCart((state) => state.deliveryArea);
  const otherDeliveryArea = useCart((state) => state.otherDeliveryArea);
  const deliveryPincode = useCart((state) => state.deliveryPincode);
  const preferredDeliveryDate = useCart((state) => state.preferredDeliveryDate);
  const subtotal = useCart(selectTotal);
  const clear = useCart((state) => state.clear);
  const [dateError, setDateError] = useState("");
  const [onlineCheckoutOpen, setOnlineCheckoutOpen] = useState(false);

  const checkoutArea =
    deliveryArea === "Other" ? otherDeliveryArea.trim() : deliveryArea;
  const canCheckout = Boolean(checkoutArea && preferredDeliveryDate);
  const deliveryFee = getDeliveryZone(deliveryPincode)?.feeINR;
  const total = subtotal + (deliveryFee ?? 0);

  function completeOrder() {
    const selectedDate = new Date(`${preferredDeliveryDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setDateError("Choose today or a future delivery date.");
      return;
    }

    setDateError("");
    window.open(
      whatsappLink(
        buildOrderMessage(lines, total, deliveryFee, checkoutArea, deliveryPincode, preferredDeliveryDate),
      ),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <CartItemsList />
        <CartDeliveryFields dateError={dateError} onDateChange={setDateError} />
        <div className="px-6 pb-4">
          <CelebrationUpsells />
        </div>
      </div>
      <CartCheckoutFooter
        subtotal={subtotal}
        total={total}
        deliveryFee={deliveryFee}
        canCheckout={canCheckout}
        onWhatsApp={completeOrder}
        onOnline={() => setOnlineCheckoutOpen(true)}
      />
      <OnlineCheckoutDialog
        open={onlineCheckoutOpen}
        onOpenChange={setOnlineCheckoutOpen}
        onComplete={clear}
        lines={lines}
        savedPincode={deliveryPincode}
        preferredDate={preferredDeliveryDate}
      />
    </>
  );
}
