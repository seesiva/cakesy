"use client";

import { DeliveryChecker } from "./DeliveryChecker";
import { getDeliveryZone } from "@/lib/delivery";
import { useCart } from "@/store/cart";

interface CartDeliveryFieldsProps {
  dateError: string;
  onDateChange: (date: string) => void;
}

const DELIVERY_AREAS = [
  "RS Puram",
  "Race Course",
  "Peelamedu",
  "Gandhipuram",
  "Saravanampatti",
  "Ganapathy",
  "Saibaba Colony",
  "Singanallur",
  "Vadavalli",
  "Kovaipudur",
  "Thudiyalur",
  "Avinashi Road",
  "Other",
];

export function CartDeliveryFields({
  dateError,
  onDateChange,
}: CartDeliveryFieldsProps) {
  const deliveryArea = useCart((state) => state.deliveryArea);
  const otherDeliveryArea = useCart((state) => state.otherDeliveryArea);
  const deliveryPincode = useCart((state) => state.deliveryPincode);
  const preferredDeliveryDate = useCart((state) => state.preferredDeliveryDate);
  const setDeliveryArea = useCart((state) => state.setDeliveryArea);
  const setOtherDeliveryArea = useCart((state) => state.setOtherDeliveryArea);
  const setDeliveryPincode = useCart((state) => state.setDeliveryPincode);
  const setPreferredDeliveryDate = useCart((state) => state.setPreferredDeliveryDate);

  return (
    <div className="grid gap-4 border-t border-border px-6 py-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="delivery-area" className="text-sm font-semibold text-text">
          Coimbatore area
        </label>
        <select
          id="delivery-area"
          required
          value={deliveryArea}
          onChange={(event) => setDeliveryArea(event.target.value)}
          className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
        >
          <option value="">Select an area</option>
          {DELIVERY_AREAS.map((area) => <option key={area} value={area}>{area}</option>)}
        </select>
      </div>
      {deliveryArea === "Other" && (
        <div className="flex flex-col gap-1">
          <label htmlFor="other-delivery-area" className="text-sm font-semibold text-text">
            Your locality
          </label>
          <input
            id="other-delivery-area"
            required
            value={otherDeliveryArea}
            onChange={(event) => setOtherDeliveryArea(event.target.value)}
            className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
          />
        </div>
      )}
      <DeliveryChecker
        id="cart-delivery-pincode"
        pincode={deliveryPincode}
        onPincodeChange={(value) => {
          setDeliveryPincode(value);
          const zone = getDeliveryZone(value);
          if (zone) setDeliveryArea(zone.locality);
        }}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor="preferred-delivery-date" className="text-sm font-semibold text-text">
          Preferred delivery date
        </label>
        <input
          id="preferred-delivery-date"
          type="date"
          required
          value={preferredDeliveryDate}
          onChange={(event) => {
            onDateChange("");
            setPreferredDeliveryDate(event.target.value);
          }}
          className="h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text focus-visible:outline-none"
        />
      </div>
      {dateError && <p className="text-xs text-danger" role="alert">{dateError}</p>}
    </div>
  );
}
