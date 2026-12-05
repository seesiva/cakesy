"use client";

import { DeliveryChecker } from "./DeliveryChecker";
import type { CreateOrderRequest, DeliveryTimeSlot } from "@/types/checkout";

interface OnlineCheckoutFieldsProps {
  customer: CreateOrderRequest["customer"];
  onFieldChange: <Key extends keyof CreateOrderRequest["customer"]>(
    key: Key,
    value: CreateOrderRequest["customer"][Key],
  ) => void;
  today: string;
}

const TIME_SLOTS: DeliveryTimeSlot[] = [
  "11 AM–2 PM",
  "2 PM–6 PM",
  "6 PM–9 PM",
];

export function OnlineCheckoutFields({
  customer,
  onFieldChange,
  today,
}: OnlineCheckoutFieldsProps) {
  return (
    <>
      <label className="grid gap-1 text-sm font-semibold text-text">
        Name
        <input required autoComplete="name" maxLength={80} value={customer.name} onChange={(event) => onFieldChange("name", event.target.value)} className="h-11 rounded-sm border border-border bg-surface px-3 font-normal" />
      </label>
      <label className="grid gap-1 text-sm font-semibold text-text">
        Phone
        <input required type="tel" autoComplete="tel" maxLength={16} value={customer.phone} onChange={(event) => onFieldChange("phone", event.target.value)} className="h-11 rounded-sm border border-border bg-surface px-3 font-normal" />
      </label>
      <label className="grid gap-1 text-sm font-semibold text-text">
        Coimbatore delivery address
        <textarea required autoComplete="street-address" maxLength={200} rows={3} value={customer.address} onChange={(event) => onFieldChange("address", event.target.value)} className="rounded-sm border border-border bg-surface px-3 py-2 font-normal" />
      </label>
      <DeliveryChecker
        pincode={customer.pincode}
        onPincodeChange={(value) => onFieldChange("pincode", value)}
        id="checkout-delivery-pincode"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-text">
          Delivery date
          <input required type="date" min={today} value={customer.date} onChange={(event) => onFieldChange("date", event.target.value)} className="h-11 rounded-sm border border-border bg-surface px-3 font-normal" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-text">
          Time slot
          <select
            value={customer.timeSlot}
            onChange={(event) => {
              const slot = TIME_SLOTS.find((option) => option === event.target.value) ?? TIME_SLOTS[0];
              onFieldChange("timeSlot", slot);
            }}
            className="h-11 rounded-sm border border-border bg-surface px-3 font-normal"
          >
            {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </label>
      </div>
    </>
  );
}
