# 05 · Page Blueprints

Section-by-section specifications for every page. Each blueprint lists sections
**in DOM/scroll order**, the components used, layout, and intent. Every page:
one `<h1>`, follows the container/section-rhythm rules, ships the SEO block from
chapter 06, and honors reduced-motion.

**Legend:** `[container]` = width token · `§y` = `--section-y` rhythm ·
components reference `03-components.md`.

---

## 1. Homepage

**Goal:** In 5 seconds, communicate "boutique artisan patisserie," not "order food."

| # | Section | Spec |
|---|---|---|
| 1 | **Hero** (full-bleed) | `[wide]` image, `[content]` text. Eyebrow "Artisan Patisserie · Coimbatore". H1 (Fraunces `--text-hero`): a single evocative line (e.g., "Cakes worth the occasion."). Subhead + Primary CTA "Explore the Menu" + WhatsApp CTA. Trust line "Handcrafted since 2019". Curtain on first load. |
| 2 | **Heritage strip** | `[content]`, cream-200 ground, §y-tight. One sentence of story + link to About. Optional whisk flourish. |
| 3 | **Signature collection** | `[content]` Product grid (featured + 3). Eyebrow "Signatures". Editorial reveal + stagger. |
| 4 | **Category explorer** | `[content]` 5 **Category Cards** (engravings): Signature · Fruit · Brownies · Desserts · Cookies. Draw-on illustrations. |
| 5 | **Editorial split — "Made to order"** | 7/5 image+text alternating. The craft story (small batches, fresh, Coimbatore). |
| 6 | **Collections** | 2–3 collection cards (Celebration · Corporate Gifting · Festive). |
| 7 | **Testimonials** | 3-up or spotlight; real reviews. |
| 8 | **Journal teaser** | 3 latest Journal Cards. |
| 9 | **Order CTA band** | Ink-navy band, cream text, whisk motif; "Order on WhatsApp" + phone + hours. |
| 10 | **Footer (full)** | NAP, socials, newsletter, policies, "since 2019". |

**Notes:** WhatsApp FAB appears after Hero. LCP element = hero image (`priority`).

---

## 2. Menu

**Goal:** Browse the full range as a curated menu, not an infinite catalog.

| # | Section | Spec |
|---|---|---|
| 1 | **Page header** | `[content]` cream-200, eyebrow "The Menu", H1 "Crafted to Crave", one-line intro. |
| 2 | **Filter/section bar** | Sticky (below nav) chips/tabs: All · Signature · Fruit · Brownies · Desserts · Cookies · Eggless. Keyboard + `aria-pressed`. |
| 3 | **Product grid per section** | Section heading (Fraunces) + **Product Cards** 2/3/4-up. Each item mirrors menu data (name, one-line descriptor, price, tags). List/grid toggle optional. |
| 4 | **Made-to-order note** | Small reassurance: lead time, customization → WhatsApp. |
| 5 | **CTA band + Footer** | as home. |

**Notes:** Menu content is the source seen in the asset (Signature/Fruit/Brownies/
Desserts/Cookies). Descriptions in ink-500; names Fraunces. Filtering is client-side, URL-synced (`?category=`), announced via `aria-live`.

---

## 3. Collections (index + detail)

**Index:** `[content]` grid of collection cards (editorial hero image + name + short line).
**Detail blueprint:**
| # | Section | Spec |
|---|---|---|
| 1 | Collection hero | Full-bleed or 7/5 editorial; collection name (H1), story paragraph. |
| 2 | Story block | `[prose]` short editorial on the theme (e.g., corporate gifting at scale). |
| 3 | Product grid | Curated Product Cards. |
| 4 | Lookbook (optional) | Horizontal scroll-snap gallery (keyboard + prev/next). |
| 5 | Inquiry CTA | For corporate: a lead form (name, company, quantity, date) + WhatsApp. |
| 6 | Footer | full. |

---

## 4. Product Details (PDP)

**Goal:** Desire + trust + a frictionless order (WhatsApp-first market).

| # | Section | Spec |
|---|---|---|
| 1 | **Breadcrumb** | Home / Menu / Category / Product. |
| 2 | **Gallery + Buy** | `lg`: 6/6 split. Left = image gallery (4 thumbs + main, lightbox, cross-section shot). Right = name (H1 Fraunces), price (tabular), descriptor, tags (Eggless/Bestseller), **options** (size, flavor, message), quantity stepper, **Primary "Add to cart" + "Order on WhatsApp"** (prefilled), lead-time note, allergen note. |
| 3 | **Details accordion** | Ingredients · Allergens · Sizes/serves · Storage · Delivery/lead time. |
| 4 | **The craft** | Short editorial + macro texture image (why this cake is special). |
| 5 | **Reviews** | Rating summary + testimonials for this product. |
| 6 | **You may also like** | 4 related Product Cards. |
| 7 | **Sticky buy bar (mobile)** | On scroll past the fold, a bottom sticky bar: price + Add/WhatsApp. |
| 8 | Footer | full. |

**Notes:** WhatsApp prefill includes product name + selected options. Structured
data = `Product` + `AggregateRating` (SEO chapter). No fake urgency/countdowns.

---

## 5. About

| # | Section | Spec |
|---|---|---|
| 1 | Hero | Warm editorial portrait (kitchen/founder) + H1 "Our Story". |
| 2 | Origin | `[prose]` the 2019 beginning — family, friends, referrals → the honest heritage. |
| 3 | **Timeline** | The Timeline component: 2019 → 2021 → 2023 → Today (cloud kitchen). Scroll draw-on. |
| 4 | Values | 3–4 value cards (Craft · Honesty · Warmth · Restraint) with engraving motifs. |
| 5 | The kitchen | Editorial split: how orders are made-to-order in Coimbatore. |
| 6 | CTA | "Taste the craft" → Menu + WhatsApp. |
| 7 | Footer | full. |

---

## 6. Founder Story

A focused, long-form editorial (`[prose]`), for depth + SEO + trust.
| # | Section | Spec |
|---|---|---|
| 1 | Editorial hero | Founder portrait, name, one-line "Founder & Head Baker". |
| 2 | Long-form narrative | `[prose]`, Fraunces drop-cap optional, pull-quotes (script accent allowed once), inline photography every few paragraphs. |
| 3 | Signature creations | 3 Product Cards the founder is known for. |
| 4 | Sign-off | A handwritten-style (script) signature line + photo. |
| 5 | CTA + Footer | full. |

---

## 7. Craft Journal (blog index + article)

**Index:** `[content]` featured Journal Card + grid; category filter; pagination.
**Article:**
| # | Section | Spec |
|---|---|---|
| 1 | Article header | Category eyebrow, H1 (Fraunces `--text-4xl`), dek, author + date + read-time, hero image (3:2). |
| 2 | Body | `[prose]` MDX: 68ch measure, 18px/1.7, styled headings, blockquotes, figures with captions, inline engravings as dividers. |
| 3 | Author card | Small bio + photo. |
| 4 | Related articles | 3 Journal Cards. |
| 5 | Newsletter + Footer | full. |

**SEO:** `Article`/`BlogPosting` schema, per-article OG image, breadcrumbs.

---

## 8. Contact

| # | Section | Spec |
|---|---|---|
| 1 | Header | H1 "Let's talk cake", warm intro. |
| 2 | **Contact split** | Left: **Form** (name, phone `+91`, email, occasion/date, message) with proper labels/validation. Right: direct channels — WhatsApp (primary, big pill), Instagram `@cakesyyyy.`, phone `+91 8015307423`, `www.cakesy.in`, hours, Coimbatore area served. |
| 3 | Map/area (optional) | Delivery area note (no exact address if home-kitchen privacy needed). |
| 4 | FAQ teaser | Link to FAQ. |
| 5 | Footer | full. |

**Notes:** WhatsApp is presented as the fastest path ("We reply within the hour").

---

## 9. FAQ

`[narrow]` container. Intro line → grouped **Accordions** (Ordering · Delivery ·
Customization · Payment · Allergens & Dietary · Corporate). Search optional.
Closes with "Still have a question? WhatsApp us." `FAQPage` schema (SEO chapter).

---

## 10. Policies (Terms · Privacy · Refund/Cancellation · Delivery)

`[prose]` container, clear H1 + last-updated date, table-of-contents anchors,
generous type (18px/1.7), plain language. One template, one per policy.
Accessible anchor links; `Article` schema optional.

---

## 11. 404

`[content]` centered. Engraving (empty cake stand). H1 "This page didn't rise."
Supportive line + Primary "Back to the Menu" + WhatsApp. Search box optional.
Real nav + footer (minimal). `noindex`.

---

## 12. Thank You / Order confirmation

| # | Section | Spec |
|---|---|---|
| 1 | Confirmation | Whisk monogram + "Thank you" (script accent allowed) + "We've received your order." |
| 2 | Summary | Order items, total (tabular), delivery date/time, order ID (mono). |
| 3 | Next steps | "We'll confirm on WhatsApp within the hour" + WhatsApp button + contact. |
| 4 | Gentle upsell | "Add a candle / gift note?" (optional, no pressure). |
| 5 | Footer | minimal. |

**Notes:** mirrors the physical thank-you card's tone ("A little thank you from
Cakesy"). `noindex`. Announce success via focus to heading.

---

## 13. Seasonal Landing Pages (template)

Reusable campaign template (Diwali · Christmas · Valentine's · Wedding season).
| # | Section | Spec |
|---|---|---|
| 1 | Seasonal hero | Campaign imagery (same light/grade; seasonal props only), H1, dates, CTA. |
| 2 | Featured seasonal products | Product grid (limited menu). |
| 3 | Story | Why this collection, this season. |
| 4 | Gifting/ordering info | Lead times, corporate bulk, WhatsApp. |
| 5 | Countdown to order-by date | Tasteful (a date, not a ticking-scarcity timer). |
| 6 | Footer | full. |

**Rules:** seasonal pages **never** change core tokens/type/logo. They may add a
scoped seasonal accent color class and swap photography props only. Set start/end
dates; auto-`noindex` after the season or redirect to Menu.

---

## Cross-page requirements (apply to all)
- Single `<h1>`; logical heading order; landmarks (`header/nav/main/footer`).
- Skip-to-content link; visible focus everywhere; keyboard-complete.
- Section rhythm via `--section-y`; containers per spec; no ad-hoc widths.
- Every route: metadata + OG + canonical + JSON-LD (chapter 06).
- WhatsApp FAB present (except checkout/thank-you where an inline CTA suffices).
- Reduced-motion + all 5 breakpoints verified before "done".

### Changelog
- **1.0** — Blueprints for all required pages + seasonal template.
