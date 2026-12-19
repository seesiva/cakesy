import type { Metadata } from "next";
import { EgglessArticle } from "@/components/sections/EgglessArticle";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Eggless? The Craft Behind Cakesy's Cakes",
  description:
    "Learn what 100% eggless means at Cakesy, how we think about texture and inclusive celebrations, and why eggless does not automatically mean healthier.",
  alternates: { canonical: `${site.url}/why-eggless` },
  openGraph: {
    title: "Why Eggless? · Cakesy Coimbatore",
    description:
      "The craft and care behind Cakesy's 100% eggless artisan cakes in Coimbatore.",
    url: `${site.url}/why-eggless`,
  },
};

export default function WhyEgglessPage() {
  return <EgglessArticle />;
}
