"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getDeliveryZone } from "@/lib/delivery";
import { loadRazorpayScript, isCreateOrderResponse } from "@/lib/razorpay-client";
import { site } from "@/lib/site";
import type { CartLine } from "@/store/cart";
import type { CreateOrderRequest } from "@/types/checkout";
import type { RazorpaySuccessResponse } from "@/types/razorpay";
import { OnlineCheckoutFields } from "./OnlineCheckoutFields";

interface OnlineCheckoutFormProps {
  lines: CartLine[];
  savedPincode: string;
  preferredDate: string;
  onPaymentConfirmed: () => void;
}

function todayAsDateInput(): string {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function productIdForLine(line: CartLine): string {
  return line.weight ? line.id.slice(0, -(line.weight.length + 1)) : line.id;
}

export function OnlineCheckoutForm({
  lines,
  savedPincode,
  preferredDate,
  onPaymentConfirmed,
}: OnlineCheckoutFormProps) {
  const [customer, setCustomer] = useState<CreateOrderRequest["customer"]>({
    name: "",
    phone: "",
    address: "",
    pincode: savedPincode,
    date: preferredDate || todayAsDateInput(),
    timeSlot: "11 AM–2 PM",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateCustomer<Key extends keyof CreateOrderRequest["customer"]>(
    key: Key,
    value: CreateOrderRequest["customer"][Key],
  ) {
    setCustomer((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!getDeliveryZone(customer.pincode)) {
      setError("Online checkout is available only in the listed delivery zones. Please confirm other pincodes on WhatsApp.");
      return;
    }

    const requestBody: CreateOrderRequest = {
      items: lines.map((line) => ({
        id: productIdForLine(line),
        quantity: line.qty,
        weight: line.weight,
      })),
      customer,
    };

    setSubmitting(true);
    try {
      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      const orderData: unknown = await orderResponse.json();
      if (!orderResponse.ok) {
        const message =
          typeof orderData === "object" &&
          orderData !== null &&
          "message" in orderData &&
          typeof orderData.message === "string"
            ? orderData.message
            : "Unable to create a payment order. Please try WhatsApp checkout.";
        throw new Error(message);
      }
      if (!isCreateOrderResponse(orderData)) {
        throw new Error("The payment service returned an invalid order response.");
      }

      await loadRazorpayScript();
      const Razorpay = window.Razorpay;
      if (!Razorpay) throw new Error("Secure checkout is unavailable. Please try again.");
      const checkout = new Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: site.name,
        description: "Eggless celebration order",
        order_id: orderData.orderId,
        prefill: { name: customer.name, contact: customer.phone },
        notes: {
          delivery_date: customer.date,
          time_slot: customer.timeSlot,
          pincode: customer.pincode,
        },
        handler: async (payment: RazorpaySuccessResponse) => {
          try {
            const response = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payment),
            });
            const verification: unknown = await response.json();
            if (
              !response.ok ||
              typeof verification !== "object" ||
              verification === null ||
              !("verified" in verification) ||
              verification.verified !== true
            ) {
              setError("Payment could not be verified yet. Please contact Cakesy with your payment reference.");
              return;
            }
            onPaymentConfirmed();
          } catch {
            setError("Payment verification could not be reached. Please contact Cakesy with your payment reference.");
          }
        },
      });
      checkout.open();
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start online checkout. Please try WhatsApp checkout.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
      <OnlineCheckoutFields
        customer={customer}
        onFieldChange={updateCustomer}
        today={todayAsDateInput()}
      />
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button type="submit" disabled={submitting} className={buttonVariants({ variant: "primary", size: "lg", pill: true, className: "w-full" })}>
        {submitting ? "Preparing secure checkout…" : "Continue to secure payment"}
      </button>
      <p className="text-center text-xs text-text-muted">
        Card and UPI payments are processed securely by Razorpay.
      </p>
    </form>
  );
}
