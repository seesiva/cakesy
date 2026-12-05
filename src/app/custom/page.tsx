import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CustomCakeBuilder } from "@/components/sections/CustomCakeBuilder";
import { MediaPlaceholder } from "@/components/sections/MediaPlaceholder";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Cake",
  description:
    "Design a custom birthday or celebration cake in Coimbatore — choose size, flavour and message, then request a quote on WhatsApp.",
  alternates: {
    canonical: `${site.url}/custom`,
  },
};

export default function CustomPage() {
  return (
    <>
      <section className="bg-bg-warm">
        <Container className="py-section-tight">
          <p className="eyebrow">Custom Cake Builder</p>
          <h1 className="mt-3 font-display text-4xl font-medium text-text">
            Design something unforgettable.
          </h1>
          <p className="measure mt-4 text-lg text-text-secondary">
            Tell us about your occasion and we&apos;ll craft a cake to match — then
            send you a quote on WhatsApp. No payment until you say yes.
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-section lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <CustomCakeBuilder />
        <aside className="order-first lg:order-last">
          <MediaPlaceholder label="Custom" className="aspect-[4/5] rounded-image lg:sticky lg:top-28" />
        </aside>
      </Container>
    </>
  );
}
