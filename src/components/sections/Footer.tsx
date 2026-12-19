import Link from "next/link";
import { AtSign, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";

const COLS = [
  {
    title: "Explore",
    links: [
      { href: "/menu", label: "Menu" },
      { href: "/custom", label: "Custom Cake" },
      { href: "/corporate-gifting", label: "Corporate Gifting" },
      { href: "/why-eggless", label: "Why Eggless?" },
      { href: "/about", label: "Our Story" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
      { href: "/policies", label: "Policies" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-surface-inverse text-text-on-dark">
      <Container className="grid gap-12 py-section md:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="measure-tight text-sm text-cream-200/80">
            Handcrafted artisan cakes, brownies and desserts — made to order in{" "}
            {site.locality} since {site.established}.
          </p>
        </div>

        {COLS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <p className="text-2xs font-semibold uppercase tracking-wider text-accent">
              {col.title}
            </p>
            {col.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-cream-200/80 underline-offset-4 hover:text-cream-50 hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        ))}

        <div className="flex flex-col gap-3">
          <p className="text-2xs font-semibold uppercase tracking-wider text-accent">
            Order &amp; Connect
          </p>
          <a
            href={whatsappLink(`Hello ${site.name}!`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cream-200/80 hover:text-cream-50"
          >
            <MessageCircle className="size-4" aria-hidden /> {site.phone}
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cream-200/80 hover:text-cream-50"
          >
            <AtSign className="size-4" aria-hidden /> @{site.instagram}
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 text-sm text-cream-200/80 hover:text-cream-50"
          >
            <Phone className="size-4" aria-hidden /> Call us
          </a>
          <p className="mt-2 text-sm text-cream-200/60">{site.hours}</p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream-200/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Handcrafted since {site.established}.
          </p>
          <p>
            {site.locality}, {site.region}, India
          </p>
        </Container>
      </div>
    </footer>
  );
}
