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
  phone: "+91 8015307423",
  whatsapp: "918015307423", // digits only, for wa.me links
  instagram: "cakesyyyy",
  instagramUrl: "https://instagram.com/cakesyyyy",
  email: "hello@cakesy.in",
  hours: "Daily · 9:00 AM – 9:00 PM",
  leadTimeHours: 48,
} as const;

/** Build a wa.me deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
