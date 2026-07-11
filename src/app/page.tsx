/**
 * Temporary landing page — Phase 0/1 pipeline verification.
 * Confirms tokens, Fraunces/Hanken fonts, and Tailwind token utilities render.
 * Replaced by the real Home blueprint (design-system/05-page-blueprints.md) in Phase 4.
 */
export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-dvh max-w-content flex-col justify-center gap-8 px-gutter py-section"
    >
      <p className="eyebrow">Artisan Patisserie · Coimbatore</p>

      <h1 className="max-w-[16ch] font-display text-hero font-normal tracking-tighter text-text">
        Cakes worth the occasion.
      </h1>

      <p className="measure text-lg text-text-secondary">
        Handcrafted in small batches, made to order since 2019. The design system
        is wired — tokens, type, and motion are ready for the real build.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <a
          href="#"
          className="inline-flex h-12 items-center rounded-sm bg-primary px-6 text-sm font-semibold tracking-wide text-primary-fg transition-colors duration-base ease-standard hover:bg-primary-hover"
        >
          Explore the Menu
        </a>
        <a
          href="#"
          className="inline-flex h-12 items-center rounded-pill border border-border px-6 text-sm font-semibold tracking-wide text-text transition-colors duration-base ease-standard hover:bg-bg-warm"
        >
          Order on WhatsApp
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {["signature", "fruit", "brownies", "desserts", "cookies"].map((c) => (
          <span
            key={c}
            className="rounded-pill border border-hairline px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-text"
          >
            {c}
          </span>
        ))}
      </div>
    </main>
  );
}
