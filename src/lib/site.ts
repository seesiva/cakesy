/**
 * Single source of business/contact truth (NAP).
 * Feeds the header, footer, contact page, WhatsApp CTAs, and LocalBusiness schema.
 * Keep identical to the Google Business Profile.
 */
export const site = {
  name: "Cakesy",
  tagline: "Artisan Patisserie",
  descriptor: "Artisan Cakes · Cloud Kitchen · Crafted to Crave",
  established: 2019,
  url: "https://www.cakesy.in",
  locality: "Coimbatore",
  region: "Tamil Nadu",
  country: "IN",
  phone: "+91 7695807423",
  phoneSecondary: "+91 8015307423",
  phones: ["+91 7695807423", "+91 8015307423"] as const,
  whatsapp: "917695807423", // digits only, for wa.me links
  instagram: "cakesy.in",
  instagramUrl: "https://instagram.com/cakesy.in",
  email: "hello@cakesy.in",
  hours: "Daily · 9:00 AM – 9:00 PM",
  leadTimeHours: 24,
} as const;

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
