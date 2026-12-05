import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { CorporateInquiryForm } from "@/components/sections/CorporateInquiryForm";
import { corporateHamperOptions, corporateQuantityTiers } from "@/data/corporate-gifting";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corporate & Bulk Gifting in Coimbatore",
  description:
    "Send 100% eggless artisan brownie boxes, cookie tins, and jar cakes to Coimbatore teams and clients. Custom branding and GST invoices available.",
  alternates: { canonical: `${site.url}/corporate-gifting` },
  openGraph: {
    title: "Corporate & Bulk Gifting in Coimbatore · Cakesy",
    description:
      "Thoughtful eggless bakery hampers for Coimbatore teams, events, and client gifting.",
    url: `${site.url}/corporate-gifting`,
    images: [`${site.url}/opengraph-image`],
  },
};

export default function CorporateGiftingPage() {
  return (
    <>
      <section className="bg-bg-warm">
        <Container className="py-section">
          <p className="eyebrow">Thoughtful gifting, made in Coimbatore</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium text-text md:text-5xl">
            Corporate &amp; Bulk Gifting
          </h1>
          <p className="measure mt-5 text-lg text-text-secondary">
            100% eggless, small-batch hampers for teams and clients—from TIDEL Park
            and CHIL SEZ in Saravanampatti to Coimbatore&apos;s textile and industrial businesses.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Badge variant="highlight">Minimum order: 15 boxes</Badge>
            <Badge variant="status">GST invoice available</Badge>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Made for teams and clients"
          title="A considered box for every kind of thank-you"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {corporateHamperOptions.map((option) => (
            <article key={option.name} className="rounded-lg border border-border bg-surface p-6">
              <p className="font-display text-2xl font-medium text-text">{option.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{option.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section warm>
        <SectionHeading eyebrow="Volume options" title="Bulk pricing, tailored to your brief" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {corporateQuantityTiers.map((tier) => (
            <article key={tier.quantity} className="rounded-lg border border-border bg-surface p-5">
              <h2 className="font-display text-xl font-medium text-text">{tier.quantity}</h2>
              <p className="mt-2 text-sm text-text-secondary">{tier.detail}</p>
              <p className="mt-4 text-sm font-semibold text-text">Request your per-box quote</p>
            </article>
          ))}
        </div>
        <p className="measure mt-5 text-sm text-text-muted">
          Final pricing depends on the hamper selection, branding, and delivery plan.
          Ask us for a tailored quote before confirming your order.
        </p>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-text">
              Tell us what you&apos;re celebrating
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-text-secondary">
              <li>Custom brand sleeves and logo stickers</li>
              <li>GST invoice available on eligible business orders</li>
              <li>Coordinated delivery for Coimbatore offices and events</li>
            </ul>
          </div>
          <CorporateInquiryForm />
        </div>
      </Section>
    </>
  );
}
