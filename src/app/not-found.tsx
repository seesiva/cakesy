import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center gap-6 py-section text-center">
      <span className="font-display text-6xl text-accent/40" aria-hidden>✦</span>
      <h1 className="font-display text-4xl font-medium text-text">This page didn&apos;t rise.</h1>
      <p className="measure-tight text-lg text-text-secondary">
        The page you&apos;re after may have moved. Let&apos;s get you back to something sweet.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/menu" className={buttonVariants({ variant: "primary" })}>
          Back to the Menu
        </Link>
        <a
          href={whatsappLink(`Hello ${site.name}!`)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "secondary", pill: true })}
        >
          Order on WhatsApp
        </a>
      </div>
    </Container>
  );
}
