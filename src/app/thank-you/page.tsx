import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center gap-6 py-section text-center">
      <span className="font-script text-5xl text-accent" aria-hidden>thank you</span>
      <h1 className="font-display text-4xl font-medium text-text">
        We&apos;ve received your request.
      </h1>
      <p className="measure-tight text-lg text-text-secondary">
        A little something we&apos;ve been baking for. We&apos;ll confirm your order
        on WhatsApp — usually within the hour.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href={whatsappLink(`Hello ${site.name}! I just placed a request.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true })}
        >
          Continue on WhatsApp
        </a>
        <Link href="/menu" className={buttonVariants({ variant: "secondary", size: "lg" })}>
          Back to the Menu
        </Link>
      </div>
    </Container>
  );
}
