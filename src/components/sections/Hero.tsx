import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

/** Type-forward hero (design-system/05-page-blueprints.md §1). */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft decorative wash — recedes behind content (decoration ≤ photography). */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 size-[36rem] rounded-full bg-accent/5 blur-3xl"
      />
      <div className="relative mx-auto flex min-h-[clamp(560px,82vh,820px)] max-w-content flex-col justify-center gap-6 px-gutter py-section-grand">
        <p className="eyebrow animate-reveal-up">
          {site.tagline} · {site.locality}
        </p>
        <h1
          className="max-w-[15ch] animate-reveal-up font-display text-hero font-normal tracking-tighter text-text"
          style={{ animationDelay: "80ms" }}
        >
          Cakes worth the occasion.
        </h1>
        <p
          className="measure animate-reveal-up text-lg text-text-secondary"
          style={{ animationDelay: "160ms" }}
        >
          Handcrafted in small batches and made to order — a boutique patisserie
          born in {site.locality}, crafting for family and friends since{" "}
          {site.established}.
        </p>
        <div
          className="flex animate-reveal-up flex-wrap items-center gap-4"
          style={{ animationDelay: "240ms" }}
        >
          <Link href="/menu" className={buttonVariants({ variant: "primary", size: "lg" })}>
            Explore the Menu
          </Link>
          <a
            href={whatsappLink(`Hello ${site.name}! I'd like to place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary", size: "lg", pill: true })}
          >
            Order on WhatsApp
          </a>
        </div>
        <p
          className="animate-reveal-up text-sm text-text-muted"
          style={{ animationDelay: "320ms" }}
        >
          Handcrafted in {site.locality} · Made to order · {site.hours}
        </p>
      </div>
    </section>
  );
}
