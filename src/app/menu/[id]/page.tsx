import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getItem, menu, itemsByCategory, categoryNames } from "@/data/menu";
import { MediaPlaceholder } from "@/components/sections/MediaPlaceholder";
import { ProductCard } from "@/components/sections/ProductCard";
import { AddToBox } from "@/components/ui/add-to-box";
import { TagBadge } from "@/components/ui/badge";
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
  return { title: item.name, description: item.descriptor };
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
  const orderMsg = `Hello ${site.name}! I'd like to order the ${item.name} (${formatINR(item.priceINR)}). `;

  // Structured data — Product + Offer and Breadcrumb (no fabricated ratings).
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.descriptor,
    category: categoryNames[item.category],
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: item.priceINR,
      priceCurrency: "INR",
      availability:
        item.available === false
          ? "https://schema.org/PreOrder"
          : "https://schema.org/InStock",
      url: `${site.url}/menu/${item.id}`,
    },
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
          {item.image ? (
            <Image
              src={item.image.src}
              alt={item.image.alt}
              width={800}
              height={1000}
              priority
              className="w-full rounded-image object-cover"
            />
          ) : (
            <MediaPlaceholder label={item.name} className="aspect-[4/5] rounded-image" />
          )}
        </div>

        <div className="flex flex-col gap-5">
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <TagBadge key={t} tag={t} />
              ))}
            </div>
          )}
          <h1 className="font-display text-4xl font-medium text-text">{item.name}</h1>
          <p className="font-display text-2xl tabular-nums text-text">
            {formatINR(item.priceINR)}
          </p>
          <p className="measure text-lg text-text-secondary">{item.descriptor}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <AddToBox item={item} />
            <a
              href={whatsappLink(orderMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "whatsapp", pill: true })}
            >
              Order on WhatsApp
            </a>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="font-semibold text-text">Made to order</dt>
              <dd className="text-text-secondary">{site.leadTimeHours}h notice appreciated</dd>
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
