/** Canonical domain models for the Cakesy menu. See CLAUDE.md §4.3. */

export type Category =
  | "signature"
  | "fruit"
  | "brownies"
  | "desserts"
  | "cookies";

export type DietTag = "eggless" | "bestseller" | "new" | "seasonal";
export type CakeWeight = "500g" | "1kg";

export interface ProductImage {
  src: string;
  alt: string;
  blurDataURL?: string;
  kind?: "photo" | "illustration";
}

export interface MenuItem {
  /** Stable slug, e.g. "crimson-velvet". */
  id: string;
  name: string;
  /** One-line descriptor, rendered in ink-500. */
  descriptor: string;
  category: Category;
  /** Integer rupees. Format with formatINR(). NOTE: placeholder pricing — confirm. */
  priceINR: number;
  /** Indicative 500g/1kg pricing for cakes; 500g matches priceINR. */
  priceByWeight?: Record<CakeWeight, number>;
  unitLabel?: string;
  sameDayAvailable?: boolean;
  tags?: DietTag[];
  image?: ProductImage;
  /** false → "Made to order" / "Sold out". Defaults to true. */
  available?: boolean;
}

export interface CategoryMeta {
  id: Category;
  name: string;
  /** Short line shown on the category card. */
  blurb: string;
  image: ProductImage;
}
