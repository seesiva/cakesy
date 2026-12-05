import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { faqs } from "@/data/faq";
import { site, whatsappLink } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about ordering, delivery, customisation and payment at Cakesy.",
  alternates: {
    canonical: "https://www.cakesy.in/faq",
  },
};

// FAQPage structured data (SEO chapter).
function FaqJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <section className="bg-bg-warm">
        <Container width="narrow" className="py-section-tight">
          <p className="eyebrow">Questions</p>
          <h1 className="mt-3 font-display text-4xl font-medium text-text">
            Everything you need to know
          </h1>
        </Container>
      </section>

      <Section container="narrow">
        <FaqAccordion />
        <div className="mt-12 rounded-lg border border-border bg-surface p-6 text-center">
          <p className="text-lg text-text">Still have a question?</p>
          <p className="mt-1 text-text-secondary">We&apos;re happiest chatting on WhatsApp.</p>
          <a
            href={whatsappLink(`Hello ${site.name}! I have a question.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "whatsapp", pill: true, className: "mt-4" })}
          >
            Message us
          </a>
        </div>
      </Section>
    </>
  );
}
