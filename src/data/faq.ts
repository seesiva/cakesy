export interface FaqItem {
  q: string;
  a: string;
  group: "Ordering" | "Delivery" | "Customization" | "Payment";
}

/** FAQ content. Answers reflect a WhatsApp-first, made-to-order cloud kitchen. */
export const faqs: FaqItem[] = [
  { group: "Ordering", q: "How do I place an order?",
    a: "Browse the menu, add what you love to your box, and check out on WhatsApp. We confirm every order personally, usually within the hour." },
  { group: "Ordering", q: "How much notice do you need?",
    a: "As we bake everything to order, we ask for at least 48 hours' notice. For custom and celebration cakes, a little more time helps us do our best work." },
  { group: "Customization", q: "Can I customise flavour, size, or a message?",
    a: "Yes — that's the heart of what we do. Use the Custom Cake Builder to tell us your occasion, size, flavour, and message, and we'll send a quote on WhatsApp." },
  { group: "Customization", q: "Do you offer eggless options?",
    a: "Many of our cakes can be made eggless on request. Mention it when you order and we'll confirm what's possible for your chosen creation." },
  { group: "Delivery", q: "Which areas do you deliver to?",
    a: "We deliver across Coimbatore. Share your location on WhatsApp and we'll confirm delivery and timing for your order." },
  { group: "Delivery", q: "How is the cake packaged?",
    a: "Every order is packed with care to travel safely and arrive looking its best — because presentation is part of the craft." },
  { group: "Payment", q: "How do I pay?",
    a: "We share payment details on WhatsApp once your order is confirmed. UPI and bank transfer are both welcome." },
];
