export interface CustomerReview {
  quote: string;
  name: string;
  date?: string;
  dateLabel?: string;
}

export const customerReviews: CustomerReview[] = [
  {
    quote: "Rose milk tres leches is so tasty with a nice flavour.",
    name: "Thilagavathy",
    date: "2026-08-17",
    dateLabel: "17 August 2026",
  },
  {
    quote:
      "Cake superb nga. Tiramisu and brownie are a little high in sweetness. Texture and softness are nice.",
    name: "Akila",
    date: "2026-08-18",
    dateLabel: "18 August 2026",
  },
  {
    quote: "My kids loved it.",
    name: "Chindu",
  },
  {
    quote: "Cake colour combination is awesome. Taste is superb.",
    name: "Haripriya",
    date: "2025-03-12",
    dateLabel: "12 March 2025",
  },
];
