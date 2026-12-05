import type { CreateOrderResponse } from "@/types/checkout";

let razorpayScriptPromise: Promise<void> | undefined;

export function loadRazorpayScript(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Could not load secure checkout."));
      document.body.appendChild(script);
    }).catch((error: unknown) => {
      razorpayScriptPromise = undefined;
      throw error;
    });
  }
  return razorpayScriptPromise;
}

export function isCreateOrderResponse(value: unknown): value is CreateOrderResponse {
  if (typeof value !== "object" || value === null) return false;
  const data = value as Record<string, unknown>;
  return (
    typeof data.orderId === "string" &&
    typeof data.amount === "number" &&
    data.currency === "INR" &&
    typeof data.keyId === "string"
  );
}
