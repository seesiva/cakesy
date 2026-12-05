"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

const fieldClass =
  "h-12 w-full rounded-sm border border-border bg-surface px-4 text-base text-text focus-visible:outline-none";

export function CorporateInquiryForm() {
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "").trim();
    const quantity = String(formData.get("quantity") ?? "").trim();
    const eventDate = String(formData.get("eventDate") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const message = [
      `Hello ${site.name}! I'd like a corporate / bulk gifting quote.`,
      `Company: ${company}`,
      `Quantity: ${quantity} boxes`,
      `Event date: ${eventDate}`,
      `Budget per box: ${budget}`,
      `Contact number: ${contact}`,
    ].join("\n");

    const url = whatsappLink(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-lg border border-border bg-surface p-6">
      <label className="grid gap-2 text-sm font-semibold text-text">
        Company name
        <input required name="company" autoComplete="organization" maxLength={100} className={fieldClass} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-text">
          Quantity of boxes
          <input required name="quantity" type="number" min={15} max={10000} step={1} placeholder="Minimum 15" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-text">
          Event date
          <input required name="eventDate" type="date" className={fieldClass} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-text">
          Budget per box
          <input required name="budget" inputMode="decimal" placeholder="e.g. ₹500–₹800" maxLength={50} className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-text">
          Contact number
          <input required name="contact" type="tel" autoComplete="tel" maxLength={16} className={fieldClass} />
        </label>
      </div>
      {whatsappUrl && (
        <p role="status" className="text-sm text-text-secondary">
          If WhatsApp did not open,{" "}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
            send your enquiry here
          </a>.
        </p>
      )}
      <button type="submit" className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "w-full sm:w-auto" })}>
        Request a Bulk Quote on WhatsApp
      </button>
    </form>
  );
}
