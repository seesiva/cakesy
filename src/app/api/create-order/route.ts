import { randomUUID } from "node:crypto";
import { celebrationAddOns } from "@/data/add-ons";
import { getDeliveryZone } from "@/lib/delivery";
import { menu } from "@/data/menu";
import type { CreateOrderRequest, DeliveryTimeSlot } from "@/types/checkout";

const TIME_SLOTS: DeliveryTimeSlot[] = ["11 AM–2 PM", "2 PM–6 PM", "6 PM–9 PM"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCheckoutRequest(value: unknown): value is CreateOrderRequest {
  if (!isRecord(value) || !Array.isArray(value.items) || !isRecord(value.customer)) return false;
  const customer = value.customer;
  return (
    value.items.length > 0 &&
    value.items.length <= 40 &&
    value.items.every((item) => {
      if (!isRecord(item)) return false;
      return (
        typeof item.id === "string" &&
        typeof item.quantity === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= 25 &&
        (
          item.weight === undefined ||
          item.weight === "500g" ||
          item.weight === "1kg"
        )
      );
    }) &&
    typeof customer.name === "string" &&
    typeof customer.phone === "string" &&
    typeof customer.address === "string" &&
    typeof customer.pincode === "string" &&
    typeof customer.date === "string" &&
    typeof customer.timeSlot === "string" &&
    TIME_SLOTS.some((slot) => slot === customer.timeSlot)
  );
}

function priceForItem(item: CreateOrderRequest["items"][number]): number | undefined {
  const menuItem = menu.find((product) => product.id === item.id);
  if (menuItem) {
    if (menuItem.priceByWeight) {
      return item.weight ? menuItem.priceByWeight[item.weight] : undefined;
    }
    return item.weight ? undefined : menuItem.priceINR;
  }

  const addOn = celebrationAddOns.find((product) => product.id === item.id);
  return item.weight ? undefined : addOn?.priceINR;
}

function isFutureOrToday(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return false;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return parsed >= today;
}

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return Response.json(
      { message: "Online payment is not configured yet. Please use WhatsApp checkout." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isCheckoutRequest(payload)) {
    return Response.json({ message: "Please check your order details and try again." }, { status: 400 });
  }

  const { customer, items } = payload;
  const cleanName = customer.name.trim();
  const cleanPhone = customer.phone.replace(/\D/g, "");
  const cleanAddress = customer.address.trim();
  const zone = getDeliveryZone(customer.pincode);
  if (
    cleanName.length < 2 ||
    cleanName.length > 80 ||
    cleanPhone.length < 10 ||
    cleanPhone.length > 15 ||
    cleanAddress.length < 10 ||
    cleanAddress.length > 200 ||
    !zone ||
    !isFutureOrToday(customer.date)
  ) {
    return Response.json({ message: "Please provide valid contact, address, delivery, and date details." }, { status: 400 });
  }

  const subtotalINR = items.reduce((total, item) => {
    const unitPrice = priceForItem(item);
    return total + (unitPrice ?? 0) * item.quantity;
  }, 0);
  if (items.some((item) => priceForItem(item) === undefined) || !Number.isSafeInteger(subtotalINR) || subtotalINR <= 0) {
    return Response.json({ message: "Your box contains an item or size we cannot price online." }, { status: 400 });
  }

  const amount = (subtotalINR + zone.feeINR) * 100;
  const receipt = `cakesy-${randomUUID().replace(/-/g, "").slice(0, 20)}`;
  let razorpayResponse: Response;
  try {
    razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount,
        currency: "INR",
        receipt,
        notes: {
          customer_name: cleanName,
          customer_phone: cleanPhone,
          delivery_address: cleanAddress,
          pincode: zone.pincode,
          locality: zone.locality,
          delivery_date: customer.date,
          time_slot: customer.timeSlot,
        },
      }),
    });
  } catch {
    return Response.json({ message: "The payment service is temporarily unreachable. Please try again." }, { status: 502 });
  }

  const result: unknown = await razorpayResponse.json().catch(() => null);
  if (
    !razorpayResponse.ok ||
    !isRecord(result) ||
    typeof result.id !== "string" ||
    result.amount !== amount ||
    result.currency !== "INR"
  ) {
    return Response.json({ message: "The payment service could not create an order. Please try WhatsApp checkout." }, { status: 502 });
  }

  return Response.json({
    orderId: result.id,
    amount,
    currency: "INR",
    keyId,
  });
}
