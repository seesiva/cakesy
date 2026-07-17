import Link from "next/link";
import Image from "next/image";
import type { MenuItem } from "@/types/menu";
import { formatINR } from "@/lib/utils";
import { TagBadge } from "@/components/ui/badge";
import { AddToBox } from "@/components/ui/add-to-box";
import { MediaPlaceholder } from "./MediaPlaceholder";

/**
 * Product card (design-system/03-components.md §6). Mostly server-rendered;
 * only the "Add to box" action is a client leaf.
 */
export function ProductCard({ item }: { item: MenuItem }) {
  const soldOut = item.available === false;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-[transform,box-shadow] duration-slow ease-entrance hover:-translate-y-1.5 hover:shadow-lift">
      <Link
        href={`/menu/${item.id}`}
        className="relative block aspect-[4/5] overflow-hidden focus-visible:outline-none"
        aria-label={`View ${item.name}`}
      >
        {item.image ? (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
            placeholder={item.image.blurDataURL ? "blur" : "empty"}
            blurDataURL={item.image.blurDataURL}
            className="object-cover transition-transform duration-slow ease-entrance group-hover:scale-[1.03]"
          />
        ) : (
          <MediaPlaceholder
            label={item.name}
            className="h-full w-full transition-transform duration-slow ease-entrance group-hover:scale-[1.03]"
          />
        )}
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-pill bg-surface-raised/90 px-3 py-1 text-2xs font-semibold uppercase tracking-wider text-text-secondary">
            Made to order
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <TagBadge key={t} tag={t} />
            ))}
          </div>
        )}

        <h3 className="font-display text-xl font-medium leading-snug text-text">
          <Link href={`/menu/${item.id}`} className="hover:text-accent-text">
            {item.name}
          </Link>
        </h3>

        <p className="text-sm leading-normal text-text-secondary">{item.descriptor}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-lg tabular-nums text-text">
            {formatINR(item.priceINR)}
          </span>
          <AddToBox item={item} />
        </div>
      </div>
    </article>
  );
}
