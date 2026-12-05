/**
 * Single source of business/contact truth (NAP).
 * Keep these details consistent with the Google Business Profile.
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
  whatsapp: "917695807423",
  instagram: "cakesy.in",
  instagramUrl: "https://instagram.com/cakesy.in",
  email: "hello@cakesy.in",
  hours: "Daily · 9:00 AM – 9:00 PM",
  openingTime: "09:00",
  closingTime: "21:00",
  openingHours: "Mo-Su 09:00-21:00",
  leadTimeHours: 24,
} as const;
