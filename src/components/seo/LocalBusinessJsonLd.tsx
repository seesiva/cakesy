import { site } from "@/lib/site";

/** Organization + LocalBusiness (Bakery) structured data — rendered site-wide. */
export function LocalBusinessJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    description: `100% eggless ${site.tagline.toLowerCase()} — handcrafted cakes, brownies and desserts made to order in ${site.locality} since ${site.established}.`,
    url: site.url,
    telephone: site.phone.replace(/\s/g, ""),
    foundingDate: String(site.established),
    priceRange: "₹₹",
    servesCuisine: "Eggless Bakery, Artisan Patisserie",
    openingHours: site.openingHours,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: site.openingTime,
      closes: site.closingTime,
    },
    keywords: [
      "custom cakes Coimbatore",
      "artisan cakes Coimbatore",
      "birthday cakes Coimbatore",
      "desserts Coimbatore",
    ],
    areaServed: [
      { "@type": "City", name: site.locality },
      { "@type": "AdministrativeArea", name: site.region },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    sameAs: [site.instagramUrl],
    potentialAction: {
      "@type": "OrderAction",
      target: `${site.url}/custom`,
      name: "Order custom cake",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
