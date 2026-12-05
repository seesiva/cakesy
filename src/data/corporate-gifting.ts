export const corporateHamperOptions = [
  {
    name: "Assorted Brownie Boxes",
    description: "Belgian couverture-inspired, 100% eggless brownies in an individually packed assortment.",
  },
  {
    name: "Artisan Cookie Tins",
    description: "Small-batch cookies presented in a keepsake tin with optional branded sleeves.",
  },
  {
    name: "Celebration Jar Cakes",
    description: "A curated selection of layered dessert jars for teams, clients, and event tables.",
  },
] as const;

export const corporateQuantityTiers = [
  { quantity: "15–49 boxes", detail: "Curated assortment and gift-ready packaging" },
  { quantity: "50–99 boxes", detail: "Volume quote with optional custom brand sleeves" },
  { quantity: "100+ boxes", detail: "Bespoke gifting plan, logo stickers, and delivery coordination" },
] as const;
