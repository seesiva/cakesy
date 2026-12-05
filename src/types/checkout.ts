import type { CakeWeight } from "@/types/menu";

export interface CheckoutItem {
  id: string;
  quantity: number;
  weight?: CakeWeight;
}

export type DeliveryTimeSlot = "11 AM–2 PM" | "2 PM–6 PM" | "6 PM–9 PM";

export interface CreateOrderRequest {
  items: CheckoutItem[];
  customer: {
    name: string;
    phone: string;
    address: string;
    pincode: string;
    date: string;
    timeSlot: DeliveryTimeSlot;
  };
}

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: "INR";
  keyId: string;
}
