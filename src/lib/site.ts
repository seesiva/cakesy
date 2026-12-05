import { site } from "@/config/site";

export { site } from "@/config/site";

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Open WhatsApp in the native app when possible, falling back to web. */
export function openWhatsApp(message?: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const url = whatsappLink(message);
  const fallback = `https://web.whatsapp.com/send?phone=${site.whatsapp}${message ? `&text=${encodeURIComponent(message)}` : ""}`;
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(window.navigator.userAgent);
  const target = isMobile ? url : fallback;

  window.open(target, "_blank", "noopener,noreferrer");
}
