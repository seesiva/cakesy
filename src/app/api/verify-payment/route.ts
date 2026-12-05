import { createHmac, timingSafeEqual } from "node:crypto";

function isVerificationRequest(
  value: unknown,
): value is { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string } {
  if (typeof value !== "object" || value === null) return false;
  const data = value as Record<string, unknown>;
  return (
    typeof data.razorpay_payment_id === "string" &&
    /^pay_[A-Za-z0-9]+$/.test(data.razorpay_payment_id) &&
    typeof data.razorpay_order_id === "string" &&
    /^order_[A-Za-z0-9]+$/.test(data.razorpay_order_id) &&
    typeof data.razorpay_signature === "string" &&
    /^[a-f\d]{64}$/i.test(data.razorpay_signature)
  );
}

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return Response.json({ message: "Payment verification is not configured." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isVerificationRequest(payload)) {
    return Response.json({ message: "Invalid payment verification details." }, { status: 400 });
  }

  const expected = createHmac("sha256", keySecret)
    .update(`${payload.razorpay_order_id}|${payload.razorpay_payment_id}`)
    .digest();
  const received = Buffer.from(payload.razorpay_signature, "hex");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return Response.json({ message: "Payment signature verification failed." }, { status: 400 });
  }

  let paymentResponse: Response;
  try {
    paymentResponse = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(payload.razorpay_payment_id)}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
        },
      },
    );
  } catch {
    return Response.json({ message: "The payment service is temporarily unreachable." }, { status: 502 });
  }

  const payment: unknown = await paymentResponse.json().catch(() => null);
  if (!paymentResponse.ok || typeof payment !== "object" || payment === null) {
    return Response.json({ message: "The payment service could not verify this payment." }, { status: 502 });
  }
  const paymentData = payment as Record<string, unknown>;
  if (
    paymentData.order_id !== payload.razorpay_order_id ||
    paymentData.status !== "captured"
  ) {
    return Response.json({ message: "Payment is not captured for this order yet." }, { status: 409 });
  }

  return Response.json({ verified: true });
}
