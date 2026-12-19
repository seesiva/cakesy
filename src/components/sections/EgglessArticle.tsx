import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { egglessArticleSections } from "@/data/eggless-article";
import { site } from "@/lib/site";

export function EgglessArticle() {
  return (
    <article>
      <header className="bg-bg-warm">
        <Container width="prose" className="py-section">
          <p className="eyebrow">The Cakesy Journal · Coimbatore</p>
          <h1 className="mt-3 font-display text-4xl font-medium text-text sm:text-5xl">
            Why eggless? The craft behind every Cakesy cake
          </h1>
          <p className="measure mt-5 text-lg text-text-secondary">
            A little about what 100% eggless means to us—and what it does, and
            does not, promise about the cake on your plate.
          </p>
          <p className="mt-5 text-sm text-text-muted">
            Cakesy · Handcrafted in {site.locality} since {site.established}
          </p>
        </Container>
      </header>

      <Container width="prose" className="py-section">
        <div className="flex flex-col gap-10">
          {egglessArticleSections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-medium text-text">
                {section.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg leading-relaxed text-text-secondary">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-border pt-8">
          <h2 className="font-display text-2xl font-medium text-text">
            Find your next favourite
          </h2>
          <p className="text-lg text-text-secondary">
            Browse our full eggless menu, baked fresh to order in Coimbatore.
          </p>
          <Link href="/menu" className={buttonVariants({ variant: "primary", pill: true })}>
            Explore the Eggless Menu
          </Link>
        </div>
      </Container>
    </article>
  );
}
