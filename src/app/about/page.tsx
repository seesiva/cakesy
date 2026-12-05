import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { MediaPlaceholder } from "@/components/sections/MediaPlaceholder";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn how Cakesy grew from home baking into a boutique artisan patisserie in Coimbatore, crafting custom cakes and celebration desserts to order.",
  alternates: {
    canonical: "https://www.cakesy.in/about",
  },
};

const TIMELINE = [
  { year: "2019", title: "The first cake", body: "It started at home — cakes for family, friends, and the birthdays that mattered." },
  { year: "2021", title: "Word of mouth", body: "Referrals turned into regulars. Every order was a chance to raise the craft." },
  { year: "2023", title: "A signature style", body: "Recipes were refined, flavours perfected, and a recognisable Cakesy taste emerged." },
  { year: "Today", title: "The next chapter", body: "A cloud kitchen bringing that same handcrafted care to more celebrations across Coimbatore." },
];

const VALUES = [
  { title: "Craft", body: "Small batches, made to order, finished by hand." },
  { title: "Honesty", body: "Real ingredients, real flavour, no shortcuts." },
  { title: "Warmth", body: "We treat every order like it's for family — because it started that way." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg-warm">
        <Container className="grid items-center gap-10 py-section lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Our Story</p>
            <h1 className="font-display text-4xl font-medium text-text">
              A patisserie that grew from home.
            </h1>
            <p className="measure text-lg text-text-secondary">
              Cakesy has existed since {site.established} — long before the cloud
              kitchen. It began by crafting cakes for family, friends, and the
              referrals that followed. This is simply the next chapter.
            </p>
          </div>
          <MediaPlaceholder label="Cakesy" className="aspect-[4/3] rounded-image" />
        </Container>
      </section>

      {/* Timeline */}
      <Section>
        <Reveal>
          <SectionHeading eyebrow="The journey" title="From a home kitchen to yours" />
        </Reveal>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((t) => (
            <li key={t.year} className="flex flex-col gap-3 bg-surface p-6">
              <span className="font-display text-3xl text-accent">{t.year}</span>
              <h3 className="font-display text-xl font-medium text-text">{t.title}</h3>
              <p className="text-sm text-text-secondary">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Values */}
      <Section warm>
        <Reveal>
          <SectionHeading eyebrow="What we believe" title="Luxury through restraint" />
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-6">
              <h3 className="font-display text-2xl font-medium text-text">{v.title}</h3>
              <p className="text-text-secondary">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-surface-inverse">
        <Container className="flex flex-col items-center gap-6 py-section text-center">
          <h2 className="max-w-[18ch] font-display text-3xl font-medium text-cream-50 sm:text-4xl">
            Taste the craft for yourself.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/menu" className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true })}>
              Explore the Menu
            </Link>
            <Link href="/custom" className={buttonVariants({ variant: "secondary", size: "lg", pill: true, className: "border-cream-200/30 text-cream-50 hover:bg-white/10" })}>
              Design a custom cake
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
