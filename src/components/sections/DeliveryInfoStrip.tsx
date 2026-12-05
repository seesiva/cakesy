import { Clock3, Leaf, MapPinned } from "lucide-react";

const DETAILS = [
  {
    icon: Leaf,
    title: "100% Eggless Kitchen",
    detail: "A dedicated vegetarian, eggless baking environment.",
  },
  {
    icon: Clock3,
    title: "Made Fresh to Order",
    detail: "4-hour notice for signature cakes; 24 hours for custom cakes.",
  },
  {
    icon: MapPinned,
    title: "Coimbatore-Wide Delivery",
    detail: "Fresh doorstep delivery across major city pincodes.",
  },
];

export function DeliveryInfoStrip() {
  return (
    <section aria-label="Cakesy ordering and delivery" className="bg-surface-inverse">
      <div className="mx-auto grid max-w-content gap-6 px-gutter py-section-tight md:grid-cols-3">
        {DETAILS.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-start gap-4">
            <Icon className="mt-1 size-6 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-medium text-cream-50">{title}</h2>
              <p className="mt-1 text-sm text-cream-200">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
