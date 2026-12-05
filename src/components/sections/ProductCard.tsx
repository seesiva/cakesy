import Link from "next/link";
import type { MenuItem } from "@/types/menu";
import { Badge, TagBadge } from "@/components/ui/badge";
import { categoryImages } from "@/data/menu";
import { ProductActions } from "./ProductActions";
import { ResponsiveImage } from "./ResponsiveImage";

/**
 * Product card (design-system/03-components.md §6). Mostly server-rendered;
 * only the "Add to box" action is a client leaf.
 */
export function ProductCard({ item }: { item: MenuItem }) {
  const soldOut = item.available === false;
  const image = item.image ?? categoryImages[item.category];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-[transform,box-shadow] duration-slow ease-entrance hover:-translate-y-1.5 hover:shadow-lift">
      <Link
        href={`/menu/${item.id}`}
        className="relative block aspect-square overflow-hidden focus-visible:outline-none"
        aria-label={`View ${item.name}`}
      >
        <ResponsiveImage
          key={image.src}
          src={image.src}
          alt={image.alt}
          label={item.name}
          kind={image.kind}
          sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
          className="h-full w-full transition-transform duration-slow ease-entrance group-hover:scale-[1.03]"
        />
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-pill bg-surface-raised/90 px-3 py-1 text-2xs font-semibold uppercase tracking-wider text-text-secondary">
            Made to order
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex min-h-22 flex-wrap content-start gap-2">
          <Badge variant="highlight">100% Eggless</Badge>
          {item.sameDayAvailable && (
            <Badge variant="status">Same-Day Available</Badge>
          )}
          {item.tags && item.tags.length > 0 && (
            item.tags.map((t) => (
              <TagBadge key={t} tag={t} />
            ))
          )}
        </div>

        <h3 className="line-clamp-2 min-h-18 font-display text-xl font-medium leading-snug text-text">
          <Link href={`/menu/${item.id}`} className="hover:text-accent-text">
            {item.name}
          </Link>
        </h3>

        <p className="line-clamp-3 min-h-16 text-sm leading-normal text-text-secondary">
          {item.descriptor}
        </p>

        <div className="mt-auto pt-2">
          <ProductActions item={item} />
        </div>
      </div>
    </article>
  );
}
