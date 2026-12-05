import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "@/styles/cakesy.tokens.css";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/sections/CartDrawer";
import { WhatsAppFab } from "@/components/sections/WhatsAppFab";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { MobileActionBar } from "@/components/sections/MobileActionBar";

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
    default: "Cakesy | Best 100% Eggless Artisan Cakes & Brownies in Coimbatore",
    template: "%s · Cakesy",
  },
  description:
    "Order handcrafted 100% eggless cakes, Belgian couverture brownies, and custom celebration cakes in Coimbatore. Baked fresh to order since 2019.",
  keywords: [
    "custom cakes Coimbatore",
    "artisan cakes Coimbatore",
    "birthday cakes Coimbatore",
    "brownies Coimbatore",
    "desserts Coimbatore",
    "Cakesy",
  ],
  category: "Food",
  applicationName: "Cakesy",
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Coimbatore",
  },
  alternates: {
    canonical: "https://www.cakesy.in",
  },
  openGraph: {
    title: "Cakesy | Best 100% Eggless Artisan Cakes & Brownies in Coimbatore",
    description:
      "Order handcrafted 100% eggless cakes, Belgian couverture brownies, and custom celebration cakes in Coimbatore. Baked fresh to order since 2019.",
    locale: "en_IN",
    type: "website",
    url: "https://www.cakesy.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cakesy | Best 100% Eggless Artisan Cakes & Brownies in Coimbatore",
    description:
      "Order handcrafted 100% eggless cakes, Belgian couverture brownies, and custom celebration cakes in Coimbatore. Baked fresh to order since 2019.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body className="pb-24 md:pb-0">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppFab />
        <MobileActionBar />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
