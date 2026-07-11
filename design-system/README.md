# Cakesy — Design System Specification (DSS)

**Artisan Patisserie · Premium Cloud Kitchen · Coimbatore, Tamil Nadu, India**
Version 1.0 · Production-ready · Owner: Brand & Product Design

> This document set is the single source of truth for the Cakesy digital brand.
> It is written so that **UI designers can build Figma files without making
> visual decisions**, **engineers can build components without guessing**,
> **motion designers implement identical animations**, and **marketing can
> extend the brand without redefining it.**

---

## 0. How to read this system

| File | Contains | Primary reader |
|---|---|---|
| `README.md` (this file) | Brand analysis, philosophy, principles, governance | Everyone |
| `tokens/cakesy.tokens.css` | **Source-of-truth design tokens** (CSS variables) | Engineers |
| `tokens/tailwind.config.ts` | Tailwind mapping of the same tokens | Engineers |
| `01-foundations.md` | Color, typography, spacing, grid, elevation, radius (full token tables + rationale) | Designers + Engineers |
| `02-motion.md` | Motion language, tokens, Framer Motion recipes | Motion + Engineers |
| `03-components.md` | Component library (purpose, variants, states, a11y, motion, dev notes) | Designers + Engineers |
| `04-photography-illustration.md` | Photography direction + illustration/iconography system | Photographers + Designers |
| `05-page-blueprints.md` | Section-by-section specs for every page | Designers + Engineers + Marketing |
| `06-accessibility-performance-seo.md` | WCAG 2.2 AA, Core Web Vitals, SEO/schema | Engineers + SEO |

**The golden rule of consumption:** never hard-code a hex, px, ms, easing, or
z-index in product code. Consume **semantic tokens only**. If a value you need
doesn't exist as a token, the answer is to add a token — not a magic number.

---

## 1. The single question

Every decision in this system answers one question:

> **"Does this increase perceived craftsmanship?"**

If the answer is no, it is redesigned or removed. Craftsmanship is not
decoration — it is **restraint, precision, and consistency**. A misaligned
baseline, an off-token color, or a janky animation all subtract craftsmanship
faster than any feature can add it.

---

## 2. Brand analysis — what the existing assets already establish

Five assets were audited (menu ×2, thank-you card, opening invitation, discount
coupon). This system **preserves and systematizes** their equity; it does not
redesign the brand.

### 2.1 Identity findings

| Element | Observed | Decision for the system |
|---|---|---|
| **Primary wordmark** | Lowercase serif "cakesy" in gold, high-contrast, distinctive curved `y` swash; a **whisk** forms the ascender flourish | This is the **canonical logo.** Formalized in §3. |
| **Lockup tagline** | "ARTISAN PATISSERIE" — dusty blue, letterspaced caps, sans | Canonical descriptor lockup. Tracking `0.24em`. |
| **Secondary "burst" logo** | Bold navy "CAKESY" + gold "menu" script + radiating rays | **Demoted** to a casual/menu-only sub-mark; not used in the web product's chrome. Prevents dual-identity dilution. |
| **Colors** | Antique gold, dusty→ink blue, butter-cream grounds | Regularized into 3 ramps (gold/blue/cream) + warm ink. See §Foundations. |
| **Illustration** | **Blue-ink engraving/etching** food art (cakes, brownies, cookies, dessert cups, fruit gateau) | The brand's crown-jewel asset. Formalized into the Illustration System. |
| **Decorative** | Pale botanical **lily** watermarks; **gold hairline frames** with notched art-deco corners | Systematized as watermark (opacity 0.08) + `.hairline-frame` motif. |
| **Typographic voice** | Serif display + calligraphic script + letterspaced sans labels | Rationalized to a 3-role system; script restricted to accents. |
| **Tone of voice** | "A little thank you from Cakesy", "Crafted to Crave", "part of our first day" | Warm, gracious, heritage-aware. Codified in §5. |
| **Heritage** | "Since 2019 — for family, friends, referrals" | Elevated to a core narrative pillar (About / Founder Story). |

### 2.2 Strengths (protect these)
1. A genuinely **distinctive illustration style** (engravings) most food brands lack.
2. A **restrained, premium palette** (gold + ink blue + cream) that already avoids the "food-delivery" look.
3. A **memorable mark** (whisk + serif) with real ownability.
4. An authentic **heritage story** (2019, home-baked → cloud kitchen).

### 2.3 Weaknesses (this system fixes)
1. **Two competing logos** → resolved via a strict logo hierarchy (§3).
2. **Two blues + several scripts** used interchangeably → single ramp + one script, role-restricted.
3. Menu artwork reads slightly **template-like** vs. the refined invitation → unified editorial grid & type.
4. **No documented spacing/type scale** → now a measurable token system.
5. **No accessibility spec** → gold's contrast limits are now codified (gold = accent, never body text on light).

---

## 3. Logo system & clear space

### 3.1 Hierarchy
1. **Primary lockup** — serif "cakesy" + whisk + "ARTISAN PATISSERIE". Used in the header, footer, share cards, packaging, invoices.
2. **Wordmark only** — "cakesy" without descriptor. Favicons ≥ 48px, tight footers, watermark.
3. **Monogram** — the **whisk glyph** alone. App icon, favicon ≤ 32px, loading curtain, order-tracking avatar.
4. **Burst sub-mark** — legacy playful lockup. **Menu PDFs / print collateral only.** Never in web chrome.

### 3.2 Rules (measurable)
- **Clear space** = height of the letter "c" in the wordmark, on all four sides. Nothing may enter it.
- **Minimum sizes:** primary lockup ≥ 120px wide (digital) / 28mm (print); monogram ≥ 20px.
- **Approved color pairings:** Gold `--gold-500` on cream/porcelain; Cream `--cream-50` on ink-navy `--blue-800`; single-ink ink-navy on cream. **Never** gold-on-white below 24px (fails contrast), gold-on-photo without a scrim, or two-color logo on a busy image.
- **Prohibited:** re-coloring outside the palette, adding shadows/bevels/gradients, stretching, rotating, re-typesetting the wordmark, or placing the burst logo in web navigation.

---

## 4. Brand principles → build rules

Each principle is paired with an enforceable build rule.

| Principle | Build rule (enforceable) |
|---|---|
| **Luxury through restraint** | Max 2 type families on screen; max 1 accent color per view; no more than one motion focal point per viewport. |
| **Photography before decoration** | Imagery is the hero; decoration (illustration, hairlines) never competes — botanical watermark opacity ≤ 0.08. |
| **Whitespace is a luxury element** | Section vertical rhythm uses `--section-y` (64–128px). Never reduce to fit more above the fold. |
| **Typography communicates quality** | Display = Fraunces only; body measure ≤ 68ch; letterspaced caps for eyebrows/labels only. |
| **Motion communicates craftsmanship** | Motion is functional/revealing, never looping/decorative. Respect reduced-motion globally. |
| **Consistency builds trust** | Tokens only. A component looks and behaves identically on every page. |
| **Every page feels intentional** | Every page follows a blueprint in `05-page-blueprints.md`; no ad-hoc layouts. |
| **Handcrafted honesty** | Real photography, real reviews, real heritage dates. No stock clichés, no fake scarcity. |

---

## 5. Verbal identity (for marketing & UI copy)

**Voice:** a gracious host in a boutique patisserie — warm, precise, unhurried, quietly proud.

| Do | Don't |
|---|---|
| "Crafted to order in small batches." | "Buy now!! Limited stock!!" |
| "A little something we've been baking." | "Mega mega deals 🔥🔥" |
| "Since 2019 — from our family's kitchen to yours." | Corporate boilerplate |
| Sentence case, generous, calm | ALL-CAPS urgency, emoji spam |

- **Numerals & currency:** Indian formatting — `₹1,299` (no decimals unless needed), lakh/thousand grouping.
- **Signature phrases (equity):** *Artisan Patisserie* · *Crafted to Crave* · *Crafted to order.*
- **Microcopy tone:** reassuring and human ("We'll confirm your order on WhatsApp within the hour.").
- **Never:** discount-led shouting, false scarcity, delivery-app urgency, exclamation stacking.

---

## 6. Governance & scalability

- **Token change process:** primitives change ~never; semantic tokens change via design review + changelog entry. Components consume semantics, so a single semantic edit re-themes the whole product.
- **Theming:** light is default; `data-theme="dark"` ("Patisserie After Dark") ships for seasonal/evening pages. Any future theme = one token block.
- **New components** must ship the full spec header (Purpose · Variants · States · Spacing · Sizing · Responsive · A11y · Motion · Dev/Implementation notes) — see `03-components.md` template.
- **Definition of Done (every UI):** tokens-only · keyboard operable · visible focus · AA contrast · reduced-motion honored · responsive at all 5 breakpoints · matches its blueprint.
- **Versioning:** semantic (MAJOR = breaking token rename, MINOR = additive, PATCH = fixes). Changelog at the bottom of each chapter.

---

## 7. Tech stack (assumed)

Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion ·
shadcn/ui (restyled to these tokens) · Vercel. Fonts self-hosted via
`next/font` (Fraunces + Hanken Grotesk variable; Petit Formal Script subset).

---

### Changelog
- **1.0** — Initial system derived from the 2026 identity assets. Establishes tokens, logo hierarchy, and the eight-chapter specification.
