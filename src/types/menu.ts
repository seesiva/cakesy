/** Canonical domain models for the Cakesy menu. See CLAUDE.md §4.3. */

export type Category =
  | "signature"
  | "fruit"
  | "brownies"
  | "desserts"
  | "cookies";

export type DietTag = "eggless" | "bestseller" | "new" | "seasonal";

export interface MenuItem {
  /** Stable slug, e.g. "crimson-velvet". */
  id: string;
  name: string;
  /** One-line descriptor, rendered in ink-500. */
  descriptor: string;
  category: Category;
  /** Integer rupees. Format with formatINR(). NOTE: placeholder pricing — confirm. */
  priceINR: number;
  tags?: DietTag[];
  image?: { src: string; alt: string; blurDataURL?: string };
  /** false → "Made to order" / "Sold out". Defaults to true. */
  available?: boolean;
}

export interface CategoryMeta {
  id: Category;
  name: string;
  /** Short line shown on the category card. */
  blurb: string;
}
