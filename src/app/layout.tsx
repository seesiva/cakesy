import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "@/styles/cakesy.tokens.css";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/sections/CartDrawer";
import { WhatsAppFab } from "@/components/sections/WhatsAppFab";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";

// Display serif — Fraunces (variable). Populates --font-display.
const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// UI / body sans — Hanken Grotesk (variable). Populates --font-sans.
const sans = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cakesy.in"),
  title: {
    default: "Cakesy — Artisan Patisserie, Coimbatore",
    template: "%s · Cakesy",
  },
  description:
    "Handcrafted artisan cakes, brownies and desserts, made to order in Coimbatore since 2019. A boutique patisserie experience.",
  openGraph: {
    title: "Cakesy — Artisan Patisserie",
    description:
      "Handcrafted artisan cakes, made to order in Coimbatore since 2019.",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppFab />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
