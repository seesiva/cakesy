import type { MetadataRoute } from "next";
import { menu } from "@/data/menu";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/custom", "/corporate-gifting", "/why-eggless", "/about", "/contact", "/faq", "/policies"].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const products = menu.map((item) => ({
    url: `${site.url}/menu/${item.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...products];
}
