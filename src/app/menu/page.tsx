import Link from "next/link";
import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/sections/ProductCard";
import { categories, itemsByCategory, categoryNames } from "@/data/menu";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse signature cakes, fruit cakes, brownies, desserts and cookies — handcrafted to order in Coimbatore.",
  alternates: {
    canonical: `${site.url}/menu`,
  },
};

const FILTERS = [
  { id: "all" as const, label: "All" },
  ...categories.map((c) => ({ id: c.id, label: c.name })),
];

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active: Category | "all" =
    categories.find((c) => c.id === category)?.id ?? "all";
  const visible: Category[] =
    active === "all" ? categories.map((c) => c.id) : [active];

  return (
    <>
      <section className="bg-bg-warm">
        <Container className="py-section-tight">
          <p className="eyebrow">The Menu</p>
          <h1 className="mt-3 font-display text-4xl font-medium text-text">
            Crafted to Crave
          </h1>
          <p className="measure mt-4 text-lg text-text-secondary">
            Every creation is baked to order in small batches. Add favourites to
            your box, or design something entirely your own.
          </p>
        </Container>
      </section>

      {/* Filter bar — sticky beneath the header */}
      <div className="sticky top-20 z-raised border-y border-border bg-bg/85 backdrop-blur-lg">
        <Container>
          <div
            role="region"
            aria-label="Filter menu by category"
            className="flex gap-2 overflow-x-auto py-3"
          >
            {FILTERS.map((f) => {
              const isActive = f.id === active;
              const href = f.id === "all" ? "/menu" : `/menu?category=${f.id}`;
              return (
                <Link
                  key={f.id}
                  href={href}
                  scroll={false}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "shrink-0 rounded-pill px-4 py-2 text-sm font-semibold tracking-wide transition-colors",
                    isActive
                      ? "bg-primary text-primary-fg"
                      : "border border-border text-text hover:bg-bg-warm",
                  )}
                >
                  {f.label}
                </Link>
              );
            })}
          </div>
        </Container>
      </div>

      {visible.map((catId) => (
        <Section key={catId}>
          <SectionHeading title={categoryNames[catId]} />
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {itemsByCategory(catId).map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </Section>
      ))}

      <Section warm rhythm="tight">
        <p className="measure mx-auto text-center text-text-secondary">
          Looking for something specific? We customise flavour, size and message
          for every occasion.{" "}
          <Link href="/custom" className="text-accent-text underline-offset-4 hover:underline">
            Design a custom cake →
          </Link>
        </p>
      </Section>
    </>
  );
}
