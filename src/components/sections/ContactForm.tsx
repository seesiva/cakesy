"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";

const labelCls = "text-sm font-semibold text-text";
const fieldCls =
  "h-12 w-full rounded-sm border border-border bg-surface px-4 text-base text-text focus-visible:outline-none";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", occasion: "", message: "" });
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please share your name and a short message.");
      return;
    }
    setError(null);
    const msg = [
      `Hello ${site.name}! My name is ${form.name}.`,
      form.occasion ? `Occasion: ${form.occasion}` : null,
      form.phone ? `Phone: ${form.phone}` : null,
      ``,
      form.message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="grid gap-6" onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-name" className={labelCls}>Your name <span className="text-text-muted">(required)</span></label>
        <input id="c-name" type="text" autoComplete="name" className={fieldCls} value={form.name} onChange={(e) => set("name", e.target.value)} aria-required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="c-phone" className={labelCls}>Phone</label>
          <input id="c-phone" type="tel" autoComplete="tel" placeholder="+91" className={fieldCls} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="c-occasion" className={labelCls}>Occasion</label>
          <input id="c-occasion" type="text" className={fieldCls} value={form.occasion} onChange={(e) => set("occasion", e.target.value)} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="c-message" className={labelCls}>Message <span className="text-text-muted">(required)</span></label>
        <textarea id="c-message" rows={4} className={cn(fieldCls, "h-auto py-3")} value={form.message} onChange={(e) => set("message", e.target.value)} aria-required aria-describedby={error ? "c-error" : undefined} />
      </div>
      {error && (
        <p id="c-error" role="alert" className="text-sm text-danger">{error}</p>
      )}
      <button type="submit" className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "justify-self-start" })}>
        Send on WhatsApp
      </button>
    </form>
  );
}
