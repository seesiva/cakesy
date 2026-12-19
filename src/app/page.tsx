import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { ProductCard } from "@/components/sections/ProductCard";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { Reveal } from "@/components/ui/reveal";
import { MediaPlaceholder } from "@/components/sections/MediaPlaceholder";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { DeliveryInfoStrip } from "@/components/sections/DeliveryInfoStrip";
import { EgglessStorySection } from "@/components/sections/EgglessStorySection";
import { CustomCakeBuilder } from "@/components/sections/CustomCakeBuilder";
import { buttonVariants } from "@/components/ui/button";
import { menu, categories } from "@/data/menu";
import { site, whatsappLink } from "@/lib/site";

export default function Home() {
  const signatures = menu.filter((m) => m.tags?.includes("bestseller")).slice(0, 4);
  const tasterBox = menu.find((item) => item.id === "cakesy-eggless-taster-box");

  return (
    <>
      <Hero />

      {/* Heritage strip */}
      <Section warm rhythm="tight">
        <Reveal className="measure mx-auto text-center">
          <p className="font-display text-2xl font-medium text-text sm:text-3xl">
            The cloud kitchen isn&apos;t the beginning — it&apos;s the next chapter.
          </p>
          <p className="mt-4 text-lg text-text-secondary">
            Cakesy began in {site.established}, baking for family, friends, and the
            referrals that followed.{" "}
            <Link href="/about" className="text-accent-text underline-offset-4 hover:underline">
              Read our story
            </Link>
            .
          </p>
        </Reveal>
      </Section>

      {/* Signatures */}
      <Section id="signatures" className="scroll-mt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="100% Eggless bestsellers"
              title="Our signatures"
              intro="Small-batch favourites, baked fresh to order in Coimbatore."
            />
            <Link
              href="/menu"
              className={buttonVariants({ variant: "secondary", size: "md" })}
            >
              View full menu
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {signatures.map((item) => (
            <Reveal key={item.id}>
              <ProductCard item={item} />
            </Reveal>
          ))}
          {tasterBox && (
            <Reveal key={tasterBox.id}>
              <ProductCard item={tasterBox} />
            </Reveal>
          )}
        </div>
      </Section>

      <ReviewsSection />
      <DeliveryInfoStrip />
      <EgglessStorySection />

      {/* Category explorer */}
      <Section warm>
        <Reveal>
          <SectionHeading
            eyebrow="Explore"
            title="Something for every occasion"
            intro="From celebration cakes to everyday cookies — browse by what you're craving."
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <Reveal key={c.id}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Editorial — made to order */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <MediaPlaceholder label="Cakesy" className="aspect-[5/4] rounded-image" />
          </Reveal>
          <Reveal>
            <div className="flex flex-col gap-5">
              <p className="eyebrow">The craft</p>
              <h2 className="font-display text-3xl font-medium text-text">
                Made to order, never mass-made.
              </h2>
              <p className="measure text-lg text-text-secondary">
                Every cake is baked to order in small batches, finished by hand, and
                packed with care. No shortcuts, no fillers — just the quiet
                craftsmanship of a boutique patisserie.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/about" className={buttonVariants({ variant: "link" })}>
                  Meet the makers →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="custom-cake-inquiry" warm>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="Made for your moment"
              title="Build your custom cake"
              intro="Share the occasion, size, flavour and date. We’ll take it from there on WhatsApp."
            />
          </Reveal>
          <div className="mt-8">
            <CustomCakeBuilder />
          </div>
        </div>
      </Section>

      {/* Order CTA band */}
      <section className="bg-surface-inverse">
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 px-gutter py-section text-center">
          <p className="text-2xs font-semibold uppercase tracking-wider text-accent">
            Ready when you are
          </p>
          <h2 className="max-w-[18ch] font-display text-3xl font-medium text-cream-50 sm:text-4xl">
            Let&apos;s make your occasion unforgettable.
          </h2>
          <a
            href={whatsappLink(`Hello ${site.name}! I'd like to place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true })}
          >
            Order on WhatsApp
          </a>
          <p className="text-sm text-cream-200/70">
            {site.phone} · {site.hours}
          </p>
        </div>
      </section>
    </>
  );
}
