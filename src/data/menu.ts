import type { Category, CategoryMeta, MenuItem } from "@/types/menu";

/**
 * Menu content — transcribed verbatim from the Cakesy menu assets.
 *
 * NOTE ON PRICING: the source menus carry no prices, so `priceINR` values below
 * are PLACEHOLDERS chosen to be plausible and are marked for confirmation.
 * Update with real prices before launch. Tags are conservative; dietary tags
 * (e.g. "eggless") are intentionally omitted until confirmed to avoid false claims.
 */

export const categories: CategoryMeta[] = [
  { id: "signature", name: "Signature Cakes", blurb: "Our most-loved creations, layered with care." },
  { id: "fruit", name: "Fruit Cakes", blurb: "Bright, seasonal fruit folded into soft sponge." },
  { id: "brownies", name: "Brownies", blurb: "Dense, fudgy, and unapologetically rich." },
  { id: "desserts", name: "Desserts", blurb: "Mousses, cheesecakes, and spoonable indulgence." },
  { id: "cookies", name: "Cookies", blurb: "Small-batch bakes for everyday moments." },
];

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
    descriptor: "Coffee-kissed cake layers with smooth mascarpone-style cream and cocoa dust.", tags: ["bestseller"] },
  { id: "golden-praline-butterscotch", name: "Golden Praline Butterscotch", category: "signature", priceINR: 1249,
    descriptor: "Butterscotch sponge layered with caramel cream and crunchy golden praline." },
  { id: "couverture-truffle", name: "Couverture Truffle", category: "signature", priceINR: 1399,
    descriptor: "A rich chocolate cake layered with silky couverture ganache.", tags: ["bestseller"] },
  { id: "crimson-velvet", name: "Crimson Velvet", category: "signature", priceINR: 1349,
    descriptor: "Soft red velvet sponge with smooth cream and a delicate cocoa finish." },
  { id: "matildas-chocolate-dream", name: "Matilda's Chocolate Dream", category: "signature", priceINR: 1449,
    descriptor: "An ultra-moist chocolate cake made for serious chocolate lovers." },
  { id: "lotus-caramel", name: "Lotus Caramel", category: "signature", priceINR: 1349,
    descriptor: "Soft cake layers with Biscoff-style caramel notes and biscuit crunch.", tags: ["new"] },
  { id: "saffron-rasamalai", name: "Saffron Rasamalai", category: "signature", priceINR: 1499,
    descriptor: "A festive milk-rich cake with saffron, cardamom, and rasamalai-inspired cream.", tags: ["seasonal"] },
  { id: "gulab-jamun-royale", name: "Gulab Jamun Royale", category: "signature", priceINR: 1499,
    descriptor: "A celebration cake layered with creamy richness and gulab jamun warmth." },
  { id: "vanilla-maison", name: "Vanilla Maison", category: "signature", priceINR: 1199,
    descriptor: "A soft vanilla cake with elegant cream layers and a clean, classic finish." },

  // ── Fruit Cakes ───────────────────────────────────────────────────
  { id: "strawberry-crush", name: "Strawberry Crush", category: "fruit", priceINR: 1299,
    descriptor: "Soft sponge layered with strawberry fruit filling and light cream.", tags: ["bestseller"] },
  { id: "blueberry-bloom", name: "Blueberry Bloom", category: "fruit", priceINR: 1349,
    descriptor: "A delicate blueberry cake with berry filling and smooth cream layers." },
  { id: "pina-colada", name: "Piña Colada", category: "fruit", priceINR: 1299,
    descriptor: "A tropical pineapple cake with creamy coconut-inspired sweetness." },
  { id: "mango-coulis", name: "Mango Coulis", category: "fruit", priceINR: 1349,
    descriptor: "Soft mango cake layered with bright mango richness and light cream.", tags: ["seasonal"] },

  // ── Brownies ──────────────────────────────────────────────────────
  { id: "midnight-fudge", name: "Midnight Fudge", category: "brownies", priceINR: 399,
    descriptor: "A dense, rich chocolate brownie with a deep cocoa bite and an intensely fudgy centre.", tags: ["bestseller"] },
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
