export interface DeliveryZone {
  locality: string;
  pincode: string;
  feeINR: number;
}

const DELIVERY_ZONES: Record<string, DeliveryZone> = {
  "641004": { locality: "Peelamedu", pincode: "641004", feeINR: 0 },
  "641002": { locality: "RS Puram", pincode: "641002", feeINR: 0 },
  "641018": { locality: "Race Course", pincode: "641018", feeINR: 0 },
  "641012": { locality: "Gandhipuram", pincode: "641012", feeINR: 0 },
  "641011": { locality: "Saibaba Colony", pincode: "641011", feeINR: 0 },
  "641006": { locality: "Ganapathy", pincode: "641006", feeINR: 0 },
  "641035": { locality: "Saravanampatti", pincode: "641035", feeINR: 79 },
  "641005": { locality: "Singanallur", pincode: "641005", feeINR: 79 },
  "641041": { locality: "Vadavalli", pincode: "641041", feeINR: 79 },
  "641042": { locality: "Kovaipudur", pincode: "641042", feeINR: 79 },
  "641034": { locality: "Thudiyalur", pincode: "641034", feeINR: 79 },
};

export function getDeliveryZone(pincode: string): DeliveryZone | undefined {
  return DELIVERY_ZONES[pincode.trim()];
}
