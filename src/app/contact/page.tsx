import type { Metadata } from "next";
import { AtSign, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/sections/ContactForm";
import { site, whatsappLink } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Cakesy in Coimbatore",
  description:
    "Call or WhatsApp Cakesy in Coimbatore for custom cakes, birthday cakes, brownies and celebration desserts made to order.",
  alternates: {
    canonical: "https://www.cakesy.in/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-bg-warm">
        <Container className="py-section-tight">
          <p className="eyebrow">Get in touch</p>
          <h1 className="mt-3 font-display text-4xl font-medium text-text">Let&apos;s talk cake</h1>
          <p className="measure mt-4 text-lg text-text-secondary">
            The fastest way to reach us is WhatsApp — we usually reply within the hour.
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-section lg:grid-cols-2 lg:gap-16">
        <ContactForm />

        <aside className="flex flex-col gap-6">
          <a
            href={whatsappLink(`Hello ${site.name}!`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "justify-start" })}
          >
            <MessageCircle className="size-5" aria-hidden /> Chat on WhatsApp
          </a>

          <dl className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-6">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-5 text-accent" aria-hidden />
              <div>
                <dt className="text-sm font-semibold text-text">Phone</dt>
                <dd className="flex flex-col">
                  {site.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-text-secondary hover:text-text"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AtSign className="mt-0.5 size-5 text-accent" aria-hidden />
              <div>
                <dt className="text-sm font-semibold text-text">Instagram</dt>
                <dd><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-text">@{site.instagram}</a></dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 text-accent" aria-hidden />
              <div>
                <dt className="text-sm font-semibold text-text">Serving</dt>
                <dd className="text-text-secondary">{site.locality}, {site.region}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 text-accent" aria-hidden />
              <div>
                <dt className="text-sm font-semibold text-text">Hours</dt>
                <dd className="text-text-secondary">{site.hours}</dd>
              </div>
            </div>
          </dl>
        </aside>
      </Container>
    </>
  );
}
