import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryMeta } from "@/types/menu";
import { itemsByCategory } from "@/data/menu";
import { ResponsiveImage } from "./ResponsiveImage";

/** Category explorer card (design-system/03-components.md §7). */
export function CategoryCard({ category }: { category: CategoryMeta }) {
  const count = itemsByCategory(category.id).length;
  return (
    <Link
      href={`/menu?category=${category.id}`}
      aria-label={`${category.name}, ${count} creations`}
      className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-lg border border-border bg-surface p-5 transition-[transform,box-shadow] duration-slow ease-entrance hover:-translate-y-1.5 hover:shadow-lift"
    >
      <span className="hairline-frame pointer-events-none absolute inset-3 rounded-md opacity-0 transition-opacity duration-slow group-hover:opacity-100" />
      <ResponsiveImage
        key={category.image.src}
        src={category.image.src}
        alt={category.image.alt}
        label={category.name}
        kind={category.image.kind}
        sizes="(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw"
        className="aspect-[4/3] rounded-md transition-transform duration-slow ease-entrance group-hover:scale-[1.02]"
      />
      <div className="flex flex-col gap-1">
        <p className="text-2xs font-semibold uppercase tracking-wider text-text-muted">
          {count} creations
        </p>
        <h3 className="flex items-center gap-2 font-display text-2xl font-medium text-text">
          {category.name}
          <ArrowRight className="size-4 -translate-x-1 text-accent opacity-0 transition-all duration-slow group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
        </h3>
        <p className="text-sm text-text-secondary">{category.blurb}</p>
      </div>
    </Link>
  );
}
