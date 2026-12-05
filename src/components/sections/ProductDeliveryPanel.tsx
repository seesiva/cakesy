"use client";

import { useState } from "react";
import { DeliveryChecker } from "@/components/sections/DeliveryChecker";

export function ProductDeliveryPanel() {
  const [pincode, setPincode] = useState("");

  return (
    <div className="mt-4 rounded-md border border-border bg-bg-warm p-4">
      <DeliveryChecker
        id="product-delivery-pincode"
        pincode={pincode}
        onPincodeChange={setPincode}
      />
    </div>
  );
}
