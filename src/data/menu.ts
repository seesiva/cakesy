import type { Category, CategoryMeta, MenuItem, ProductImage } from "@/types/menu";

/**
 * Menu content — transcribed verbatim from the Cakesy menu assets.
 *
 * NOTE ON PRICING: the source menus carry no prices, so these are indicative
 * estimates and must be confirmed before launch. The eggless positioning is
 * brand-wide; same-day availability is only shown on explicitly flagged items.
 */

export const categories: CategoryMeta[] = [
  {
    id: "signature",
    name: "Signature Cakes",
    blurb: "Our most-loved creations, layered with care.",
    image: {
      src: "/menu/layered-truffle-cake.png",
      alt: "Cakesy illustration of a layered chocolate celebration cake",
      kind: "illustration",
    },
  },
  {
    id: "fruit",
    name: "Fruit Cakes",
    blurb: "Bright, seasonal fruit folded into soft sponge.",
    image: {
      src: "/menu/fruit-cake-slice.png",
      alt: "Cakesy illustration of a fruit cake slice",
      kind: "illustration",
    },
  },
  {
    id: "brownies",
    name: "Brownies",
    blurb: "Dense, fudgy, and unapologetically rich.",
    image: {
      src: "/menu/brownie-stack.png",
      alt: "Cakesy illustration of a stack of chocolate brownies",
      kind: "illustration",
    },
  },
  {
    id: "desserts",
    name: "Desserts",
    blurb: "Mousses, cheesecakes, and spoonable indulgence.",
    image: {
      src: "/menu/cinnamon-rolls-pair.png",
      alt: "Cakesy illustration of two freshly baked cinnamon rolls",
      kind: "illustration",
    },
  },
  {
    id: "cookies",
    name: "Cookies",
    blurb: "Small-batch bakes for everyday moments.",
    image: {
      src: "/menu/chocolate-chip-cookies.png",
      alt: "Cakesy illustration of chocolate chunk cookies",
      kind: "illustration",
    },
  },
];

export const categoryImages: Record<Category, ProductImage> = {
  signature: categories[0].image,
  fruit: categories[1].image,
  brownies: categories[2].image,
  desserts: categories[3].image,
  cookies: categories[4].image,
};

export const categoryNames: Record<Category, string> = {
  signature: "Signature Cakes",
  fruit: "Fruit Cakes",
  brownies: "Brownies",
  desserts: "Desserts",
  cookies: "Cookies",
};

export const menu: MenuItem[] = [
  // ── Signature Cakes ───────────────────────────────────────────────
  { id: "espresso-mascarpone", name: "Espresso Mascarpone", category: "signature", priceINR: 1299,
    priceByWeight: { "500g": 1299, "1kg": 2499 },
    descriptor: "Coffee-kissed cake layers with smooth mascarpone-style cream and cocoa dust.", tags: ["bestseller"],
    image: {
      src: "/menu/layered-truffle-cake.png",
      alt: "Cakesy illustration of a layered chocolate cake",
      kind: "illustration",
    } },
  { id: "golden-praline-butterscotch", name: "Golden Praline Butterscotch", category: "signature", priceINR: 1249,
    priceByWeight: { "500g": 1249, "1kg": 2399 },
    descriptor: "Butterscotch sponge layered with caramel cream and crunchy golden praline." },
  { id: "couverture-truffle", name: "Couverture Truffle", category: "signature", priceINR: 1399,
    priceByWeight: { "500g": 1399, "1kg": 2699 },
    descriptor: "A rich chocolate cake layered with silky couverture ganache.", tags: ["bestseller"],
    image: {
      src: "/menu/couverture-truffle.jpg",
      alt: "Cakesy's Couverture Truffle, an eggless chocolate ganache cake with a swirled finish, photographed in Coimbatore",
      kind: "photo",
      blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANAAwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCe51OeeRmWRkUH5VU4q1balcNCMFG9361nX1uLS9eJWLLnIz2zWlYaXHJbK7OwyegrHllc1bikf//Z",
    } },
  { id: "crimson-velvet", name: "Crimson Velvet", category: "signature", priceINR: 1349,
    priceByWeight: { "500g": 1349, "1kg": 2599 },
    descriptor: "Soft red velvet sponge with smooth cream and a delicate cocoa finish." },
  { id: "matildas-chocolate-dream", name: "Matilda's Chocolate Dream", category: "signature", priceINR: 1449,
    priceByWeight: { "500g": 1449, "1kg": 2799 },
    descriptor: "An ultra-moist chocolate cake made for serious chocolate lovers." },
  { id: "lotus-caramel", name: "Lotus Caramel", category: "signature", priceINR: 1349,
    priceByWeight: { "500g": 1349, "1kg": 2599 },
    descriptor: "Soft cake layers with Biscoff-style caramel notes and biscuit crunch.", tags: ["new"] },
  { id: "saffron-rasamalai", name: "Saffron Rasamalai", category: "signature", priceINR: 1499,
    priceByWeight: { "500g": 1499, "1kg": 2899 },
    descriptor: "A festive milk-rich cake with saffron, cardamom, and rasamalai-inspired cream.", tags: ["seasonal"] },
  { id: "gulab-jamun-royale", name: "Gulab Jamun Royale", category: "signature", priceINR: 1499,
    priceByWeight: { "500g": 1499, "1kg": 2899 },
    descriptor: "A celebration cake layered with creamy richness and gulab jamun warmth." },
  { id: "vanilla-maison", name: "Vanilla Maison", category: "signature", priceINR: 1199,
    priceByWeight: { "500g": 1199, "1kg": 2299 },
    descriptor: "A soft vanilla cake with elegant cream layers and a clean, classic finish." },

  // ── Fruit Cakes ───────────────────────────────────────────────────
  { id: "strawberry-crush", name: "Strawberry Crush", category: "fruit", priceINR: 1299,
    priceByWeight: { "500g": 1299, "1kg": 2499 },
    descriptor: "Soft sponge layered with strawberry fruit filling and light cream.", tags: ["bestseller"],
    image: {
      src: "/menu/fruit-cake-slice.png",
      alt: "Cakesy illustration of a fruit-filled cake slice",
      kind: "illustration",
    } },
  { id: "blueberry-bloom", name: "Blueberry Bloom", category: "fruit", priceINR: 1349,
    priceByWeight: { "500g": 1349, "1kg": 2599 },
    descriptor: "A delicate blueberry cake with berry filling and smooth cream layers." },
  { id: "pina-colada", name: "Piña Colada", category: "fruit", priceINR: 1299,
    priceByWeight: { "500g": 1299, "1kg": 2499 },
    descriptor: "A tropical pineapple cake with creamy coconut-inspired sweetness." },
  { id: "mango-coulis", name: "Mango Coulis", category: "fruit", priceINR: 1349,
    priceByWeight: { "500g": 1349, "1kg": 2599 },
    descriptor: "Soft mango cake layered with bright mango richness and light cream.", tags: ["seasonal"] },

  // ── Brownies ──────────────────────────────────────────────────────
  { id: "midnight-fudge", name: "Midnight Fudge", category: "brownies", priceINR: 399,
    descriptor: "A dense, rich chocolate brownie with a deep cocoa bite and an intensely fudgy centre.", tags: ["bestseller"],
    sameDayAvailable: true,
    image: {
      src: "/menu/brownie-stack.png",
      alt: "Cakesy illustration of rich, fudgy brownies",
      kind: "illustration",
    } },
  { id: "walnut-toffee", name: "Walnut Toffee", category: "brownies", priceINR: 449,
    descriptor: "A rich brownie finished with roasted walnuts and golden caramel-toffee notes." },
  { id: "biscoff-crumb", name: "Biscoff Crumb", category: "brownies", priceINR: 449,
    descriptor: "A fudgy brownie with warm Biscoff spice and caramelised biscuit crumble." },
  { id: "rocher-brownie", name: "Rocher Brownie", category: "brownies", priceINR: 499,
    descriptor: "A premium hazelnut-chocolate brownie inspired by the classic Rocher crunch.", tags: ["new"] },
  { id: "oreo-crumble", name: "Oreo Crumble", category: "brownies", priceINR: 449,
    descriptor: "A chewy brownie layered with buttery cookie crumble and chocolate richness." },

  // ── Desserts ──────────────────────────────────────────────────────
  { id: "mocha-noir", name: "Mocha Noir", category: "desserts", priceINR: 349,
    descriptor: "A silky chocolate mousse with deep cocoa and a gentle coffee finish." },
  { id: "the-chocolate-trio", name: "The Chocolate Trio", category: "desserts", priceINR: 399,
    descriptor: "A smooth mousse layered with three shades of chocolate indulgence.", tags: ["bestseller"] },
  { id: "cakesy-eggless-taster-box", name: "The Cakesy Eggless Taster Box", category: "desserts", priceINR: 499,
    unitLabel: "Box",
    descriptor: "First time ordering? Try 1 Midnight Fudge Brownie, 1 Artisan Cookie, and 1 Cheesecake Jar.",
    sameDayAvailable: true },
  { id: "chocolate-cinnamon-swirl", name: "Chocolate Cinnamon Swirl", category: "desserts", priceINR: 349,
    descriptor: "A soft roll swirled with cinnamon warmth and chocolate richness." },
  { id: "gulabi-tres-leches", name: "Gulabi Tres Leches", category: "desserts", priceINR: 379,
    descriptor: "A rose milk-soaked sponge finished with soft cream and floral sweetness.", tags: ["new"] },
  { id: "soft-set-cheesecake", name: "Soft Set Cheesecake", category: "desserts", priceINR: 399,
    descriptor: "A cool, creamy no-bake cheesecake with a soft melt-in-the-mouth texture." },
  { id: "new-york-baked-cheesecake", name: "New York Baked Cheesecake", category: "desserts", priceINR: 449,
    descriptor: "A rich, slow-baked cheesecake with a dense creamy centre and golden top." },

  // ── Cookies ───────────────────────────────────────────────────────
  { id: "chocolate-chunk-cookies", name: "Chocolate Chunk Cookies", category: "cookies", priceINR: 249,
    descriptor: "A buttery cookie loaded with generous chunks of chocolate.", tags: ["bestseller"] },
  { id: "salted-butter-cookie", name: "Salted Butter Cookie", category: "cookies", priceINR: 249,
    descriptor: "A crisp, tender butter cookie with a refined sweet-salty finish." },
];

/** All items in a category, in menu order. */
export function itemsByCategory(category: Category): MenuItem[] {
  return menu.filter((m) => m.category === category);
}

/** Look up a single item by slug. */
export function getItem(id: string): MenuItem | undefined {
  return menu.find((m) => m.id === id);
}
