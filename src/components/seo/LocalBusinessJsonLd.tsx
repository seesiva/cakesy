import { site } from "@/lib/site";

/** Organization + LocalBusiness (Bakery) structured data — rendered site-wide. */
export function LocalBusinessJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    description: `${site.tagline} — handcrafted artisan cakes made to order in ${site.locality} since ${site.established}.`,
    url: site.url,
    telephone: site.phone,
    foundingDate: String(site.established),
    priceRange: "₹₹",
    servesCuisine: "Cakes, Desserts, Patisserie",
    areaServed: { "@type": "City", name: site.locality },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    sameAs: [site.instagramUrl],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
