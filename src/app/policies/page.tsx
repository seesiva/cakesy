import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Policies",
  description: "Ordering, delivery, cancellation and privacy policies for Cakesy.",
  alternates: {
    canonical: "https://www.cakesy.in/policies",
  },
};

const SECTIONS = [
  {
    id: "ordering",
    title: "Ordering",
    body: `All cakes and desserts are made to order. We ask for at least ${site.leadTimeHours} hours' notice; celebration and custom cakes may need more. Your order is confirmed once we reply on WhatsApp and payment details are shared.`,
  },
  {
    id: "delivery",
    title: "Delivery",
    body: `We deliver across ${site.locality}. Delivery timing and charges are confirmed on WhatsApp based on your location. Please ensure someone is available to receive the order at the agreed time.`,
  },
  {
    id: "cancellation",
    title: "Cancellation & refunds",
    body: "As everything is freshly made to order, cancellations are only possible before baking begins. Please talk to us on WhatsApp as early as possible and we'll do our best to help.",
  },
  {
    id: "privacy",
    title: "Privacy",
    body: "We only use the details you share (name, phone, order preferences) to prepare and deliver your order and to stay in touch about it. We never sell your information.",
  },
];

export default function PoliciesPage() {
  return (
    <Container width="prose" className="py-section">
      <p className="eyebrow">Good to know</p>
      <h1 className="mt-3 font-display text-4xl font-medium text-text">Policies</h1>
      <p className="mt-2 text-sm text-text-muted">Last updated: July 2026</p>

      <div className="mt-10 flex flex-col gap-10">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id}>
            <h2 className="font-display text-2xl font-medium text-text">{s.title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-text-secondary">{s.body}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}
