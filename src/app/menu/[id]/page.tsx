import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getItem, menu, itemsByCategory, categoryNames, categoryImages } from "@/data/menu";
import { ResponsiveImage } from "@/components/sections/ResponsiveImage";
import { ProductCard } from "@/components/sections/ProductCard";
import { Badge, TagBadge } from "@/components/ui/badge";
import { ProductActions } from "@/components/sections/ProductActions";
import { ProductDeliveryPanel } from "@/components/sections/ProductDeliveryPanel";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return menu.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getItem(id);
  if (!item) return { title: "Not found" };
  return {
    title: `${item.name} | 100% Eggless ${categoryNames[item.category]} in Coimbatore`,
    description: `${item.descriptor} Order this 100% eggless ${categoryNames[item.category].toLowerCase()} creation, freshly made in Coimbatore by Cakesy.`,
    alternates: {
      canonical: `${site.url}/menu/${id}`,
    },
    openGraph: {
      title: `${item.name} · Cakesy Coimbatore`,
      description: `${item.descriptor} Handcrafted 100% eggless in Coimbatore.`,
      url: `${site.url}/menu/${id}`,
      images: [`${site.url}/menu/${id}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.name} · Cakesy Coimbatore`,
      description: `${item.descriptor} Handcrafted 100% eggless in Coimbatore.`,
      images: [`${site.url}/menu/${id}/opengraph-image`],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItem(id);
  if (!item) notFound();

  const related = itemsByCategory(item.category)
    .filter((i) => i.id !== item.id)
    .slice(0, 4);
  const orderMsg = `Hello ${site.name}! I'd like to order the ${item.name}${item.priceByWeight ? " (500g)" : ""} (${formatINR(item.priceINR)}).`;

  // Structured data — Product + Offer and Breadcrumb (no fabricated ratings).
  const productImage = item.image ?? categoryImages[item.category];
  const offers = item.priceByWeight
    ? Object.entries(item.priceByWeight).map(([weight, price]) => ({
        "@type": "Offer",
        name: `${item.name} ${weight}`,
        price,
        priceCurrency: "INR",
        availability:
          item.available === false
            ? "https://schema.org/PreOrder"
            : "https://schema.org/InStock",
        url: `${site.url}/menu/${item.id}`,
      }))
    : {
        "@type": "Offer",
        price: item.priceINR,
        priceCurrency: "INR",
        availability:
          item.available === false
            ? "https://schema.org/PreOrder"
            : "https://schema.org/InStock",
        url: `${site.url}/menu/${item.id}`,
      };
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.descriptor,
    image: `${site.url}${productImage.src}`,
    category: categoryNames[item.category],
    brand: { "@type": "Brand", name: site.name },
    offers,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Menu", item: `${site.url}/menu` },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryNames[item.category],
        item: `${site.url}/menu?category=${item.category}`,
      },
      { "@type": "ListItem", position: 4, name: item.name, item: `${site.url}/menu/${item.id}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Container className="pt-8">
        <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-text">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/menu" className="hover:text-text">Menu</Link></li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/menu?category=${item.category}`} className="hover:text-text">
                {categoryNames[item.category]}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-text-secondary" aria-current="page">{item.name}</li>
          </ol>
        </nav>
      </Container>

      <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <ResponsiveImage
            src={productImage.src}
            alt={productImage.alt}
            label={item.name}
            kind={productImage.kind}
            sizes="(min-width:1024px) 50vw, 100vw"
            priority
            className="aspect-[4/5] rounded-image"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="highlight">100% Eggless</Badge>
            {item.sameDayAvailable && (
              <Badge variant="status">Same-Day Available</Badge>
            )}
            {item.tags && item.tags.length > 0 && (
              item.tags.map((t) => (
                <TagBadge key={t} tag={t} />
              ))
            )}
          </div>
          <h1 className="font-display text-4xl font-medium text-text">{item.name}</h1>
          <p className="measure text-lg text-text-secondary">{item.descriptor}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ProductActions item={item} />
            <a
              href={whatsappLink(orderMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "whatsapp", pill: true })}
            >
              Order {item.priceByWeight ? "500g " : ""}on WhatsApp
            </a>
          </div>

          <ProductDeliveryPanel />

          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="font-semibold text-text">Made to order</dt>
              <dd className="text-text-secondary">
                4-hour notice for signature cakes; 24 hours for custom cakes
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-text">Delivery</dt>
              <dd className="text-text-secondary">Across {site.locality}</dd>
            </div>
            <div>
              <dt className="font-semibold text-text">Customisation</dt>
              <dd className="text-text-secondary">Flavour, size &amp; message</dd>
            </div>
            <div>
              <dt className="font-semibold text-text">Pricing</dt>
              <dd className="text-text-secondary">Final quote on WhatsApp</dd>
            </div>
          </dl>
        </div>
      </Container>

      {related.length > 0 && (
        <Section warm>
          <SectionHeading
            eyebrow="You may also like"
            title={`More ${categoryNames[item.category].toLowerCase()}`}
          />
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} item={r} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
