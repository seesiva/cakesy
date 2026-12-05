"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site, openWhatsApp } from "@/lib/site";
import { menu } from "@/data/menu";

const OCCASIONS = ["Birthday", "Anniversary", "Baby Shower", "Corporate / Bulk Gifting", "Other"];
const SIZES = ["500g (6-8 pax)", "1kg (10-14 pax)", "1.5kg+ / Tiered"];
const FLAVOURS = [
  ...menu.filter((m) => m.category === "signature" || m.category === "fruit").map((m) => m.name),
  "Other (I'll describe it)",
];

const labelCls = "text-sm font-semibold text-text";
const fieldCls =
  "h-12 w-full rounded-sm border border-border bg-surface px-4 text-base text-text focus-visible:outline-none";

export function CustomCakeBuilder() {
  const [form, setForm] = useState({
    occasion: OCCASIONS[0],
    size: SIZES[0],
    flavour: FLAVOURS[0],
    date: "",
    message: "",
    details: "",
    name: "",
  });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const summary = [
    `Hello ${site.name}! I'd like to design a custom cake:`,
    ``,
    `• Occasion: ${form.occasion}`,
    `• Size: ${form.size}`,
    `• Flavour: ${form.flavour}`,
    form.date ? `• Event date: ${form.date}` : null,
    form.message ? `• Message on cake: "${form.message}"` : null,
    form.details ? `• Notes: ${form.details}` : null,
    form.name ? `• Name: ${form.name}` : null,
    ``,
    `(Sent from cakesy.in)`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  return (
    <form
      className="grid gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        openWhatsApp(summary);
      }}
    >
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="col-span-full mb-1 font-display text-xl font-medium text-text">
          Step 1 · Occasion
        </legend>
        <div className="flex flex-col gap-2">
          <label htmlFor="occasion" className={labelCls}>Occasion</label>
          <select id="occasion" className={fieldCls} value={form.occasion} onChange={(e) => set("occasion", e.target.value)}>
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="col-span-full mb-1 font-display text-xl font-medium text-text">
          Step 2 · Size &amp; flavour
        </legend>
        <div className="flex flex-col gap-2">
          <label htmlFor="size" className={labelCls}>Size</label>
          <select id="size" className={fieldCls} value={form.size} onChange={(e) => set("size", e.target.value)}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="flavour" className={labelCls}>Flavour</label>
          <select id="flavour" className={fieldCls} value={form.flavour} onChange={(e) => set("flavour", e.target.value)}>
            {FLAVOURS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
      </fieldset>

      <fieldset className="grid gap-4">
        <legend className="font-display text-xl font-medium text-text">
          Step 3 · Event details
        </legend>
        <div className="flex flex-col gap-2">
          <label htmlFor="date" className={labelCls}>Event date</label>
          <input
            id="date"
            type="date"
            required
            className={fieldCls}
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="details" className={labelCls}>Note to inspire the design</label>
          <textarea id="details" rows={3} className={cn(fieldCls, "h-auto py-3")} placeholder="Colours, theme, dietary needs, or anything you'd love us to know…" value={form.details} onChange={(e) => set("details", e.target.value)} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className={labelCls}>Message on cake <span className="font-normal text-text-muted">(optional)</span></label>
          <input id="message" type="text" maxLength={60} className={fieldCls} placeholder="e.g. Happy Birthday, Meera!" value={form.message} onChange={(e) => set("message", e.target.value)} />
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className={labelCls}>Your name</label>
        <input id="name" type="text" className={fieldCls} value={form.name} onChange={(e) => set("name", e.target.value)} />
      </div>

      <div className="flex flex-col items-start gap-3">
        <button type="submit" className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true })}>
          <MessageCircle className="size-5" aria-hidden /> Send my request on WhatsApp
        </button>
        <p className="text-xs text-text-muted">
          We&apos;ll review your idea and reply with a quote, usually within the hour. Nothing is charged until you confirm.
        </p>
        <p className="text-xs text-text-muted">
          Once WhatsApp opens, attach reference photos directly to the chat.
        </p>
      </div>
    </form>
  );
}
