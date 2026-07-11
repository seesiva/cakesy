# 01 · Foundations

Color · Typography · Spacing · Grid · Radius · Elevation · Layout tokens.
Token source of truth: [`tokens/cakesy.tokens.css`](tokens/cakesy.tokens.css).

---

## 1. Color

### Purpose
Encode the brand's gold / ink-blue / cream equity into an accessible, themeable
system that reads as "boutique European patisserie," never "food delivery."

### Design intent
A **warm, low-chroma** world: cream grounds, ink-blue structure, gold as the
rare precious accent. Color does little; whitespace and photography do the work.

### Business rationale
Restraint signals price confidence. A disciplined palette makes every product
photo look more expensive and every page feel like one curated brand.

### The three ramps + ink

**Gold — signature accent** (hairlines, dividers, hover, decoration, logo)
| Token | Hex | Use |
|---|---|---|
| `--gold-300` | `#D9B571` | Hairline frames, dividers |
| `--gold-500` | `#B7893F` | **Brand anchor** — logo, accent fills (non-text) |
| `--gold-600` | `#9A6E2E` | Accent hover |
| `--gold-700` | `#7C5722` | **AA-safe gold text** on light grounds |

**Blue — structure & primary action** (dusty → ink)
| Token | Hex | Use |
|---|---|---|
| `--blue-400` | `#5E7C9B` | Patisserie blue — secondary text on light, focus ring |
| `--blue-500` | `#456185` | Info, links |
| `--blue-700` | `#2A3F63` | **Ink navy — primary action, engraving ink, banners** |
| `--blue-800` | `#1E2E49` | Inverse surfaces, primary hover |

**Cream — grounds & surfaces**
| Token | Hex | Use |
|---|---|---|
| `--cream-50` | `#FDFBF7` | Raised surfaces / cards |
| `--cream-100` | `#FBF7F0` | **Default page ground** |
| `--cream-200` | `#F7EFDC` | Warm/editorial sections (menu feel) |
| `--cream-300` | `#EFE7D6` | Borders, subtle fills |

**Ink — warm text (never pure black)**
| Token | Hex | Use |
|---|---|---|
| `--ink-900` | `#241F1B` | Primary text |
| `--ink-500` | `#6B5F52` | Secondary text |
| `--ink-300` | `#9B8F80` | Muted / captions / disabled |

### The critical accessibility decision (read this)
`--gold-500` on white measures **≈ 3.1:1** — it **fails** AA for body text.
Therefore, system-wide:

- **Gold = accent only** (lines, decoration, icons ≥ 24px, non-text fills).
- **Ink navy `--blue-700` = the primary ACTION color** (buttons, links) — it is
  accessible and already appears in the brand's banners/engravings.
- **Gold text** is permitted **only** as `--gold-700` (`#7C5722`, ≈ 6:1) or at
  large display sizes (≥ 24px / ≥ 18.66px bold, which need only 3:1).

This resolves the brand's central tension without losing the gold's presence.

### Verified contrast pairings (WCAG 2.2)
| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `ink-900` | `cream-100` | ~13:1 | AAA ✅ |
| `ink-500` | `cream-100` | ~5.4:1 | AA body ✅ |
| `blue-700` | `cream-50` | ~9.2:1 | AAA ✅ |
| `cream-50` | `blue-800` (inverse) | ~11:1 | AAA ✅ |
| `gold-700` | `cream-50` | ~6:1 | AA body ✅ |
| `gold-500` | `cream-50` | ~3.1:1 | **large text / non-text only** ⚠️ |
| `cream-50` | `gold-500` (button) | ~3.1:1 | **avoid as text button** ⚠️ |

> Engineers: a Storybook contrast test must fail the build if any text token
> pairing drops below 4.5:1 (3:1 for ≥24px). See `06-…-seo.md`.

### Semantic mapping (consume these, not primitives)
See the `--color-*` block in the token file. Key roles: `--color-bg`,
`--color-surface`, `--color-text`, `--color-primary` (= ink navy),
`--color-accent` (= gold), `--color-border`, `--color-hairline`, `--color-focus`.

### Accessibility notes
- Never use color as the **sole** carrier of meaning (add icon/text/underline).
- Links in body copy: `blue-500` **with** underline; do not rely on hue alone.
- Disabled = `ink-300` text at 0.6 opacity **plus** `aria-disabled`.

### Developer notes
- Colors are exposed as CSS vars → Tailwind via `rgb(from var(--x) r g b / <alpha>)`, so opacity modifiers (`bg-primary/40`) and theming both work.
- Dark theme = the `[data-theme="dark"]` block only; components need no changes.

### Future scalability
Seasonal accents (e.g., a festive saffron or a monsoon teal) may be added as a
**4th, temporary ramp** scoped to a campaign class — never by editing core ramps.

---

## 2. Typography

### Purpose
Make quality legible. Type is the loudest signal of craft on a mostly-image site.

### Design intent
A **high-contrast serif** (Fraunces) for expression + a **warm humanist sans**
(Hanken Grotesk) for calm UI/reading + a **calligraphic script** used like a
garnish (rare, precious). Matches the assets' serif-wordmark / letterspaced-caps
voice while fixing their script over-use.

### Type roles
| Role | Family | Token | Notes |
|---|---|---|---|
| Display / headings | **Fraunces** (variable, `opsz` `SOFT` `WONK`) | `--font-display` | Optical sizing on; `SOFT 4`, `WONK 1` for artisanal warmth |
| Body / UI | **Hanken Grotesk** (variable) | `--font-sans` | Fallback `Inter`, then system |
| Script accent | **Petit Formal Script** | `--font-script` | Decorative only — see restrictions |
| Mono | IBM Plex Mono | `--font-mono` | Order IDs, code, receipts |

> **Alternatives if licensing/perf requires:** Display → *Cormorant Garamond*;
> Sans → *Inter*. Do not substitute the script without brand review.

### Type scale (fluid, clamp-based)
| Token | Size (min→max) | Role | Family / weight / tracking |
|---|---|---|---|
| `--text-hero` | 52 → 96px | Hero display | Fraunces 400, `-0.02em`, leading 1.02 |
| `--text-4xl` | 44 → 72px | H1 | Fraunces 400–500, `-0.01em`, 1.08 |
| `--text-3xl` | 36 → 56px | H2 | Fraunces 500, 1.15 |
| `--text-2xl` | 30 → 40px | H3 | Fraunces 500, 1.2 |
| `--text-xl` | 24 → 28px | H4 / lead | Fraunces 500 or Sans 600 |
| `--text-lg` | 20 → 22px | Lead paragraph | Sans 400, 1.5 |
| `--text-body` | 18px | **Reading body** | Sans 400, **1.7**, measure ≤ 68ch |
| `--text-base` | 16px | UI default | Sans 400–500, 1.5 |
| `--text-sm` | 14px | Labels, meta | Sans 500 |
| `--text-xs` | 12px | Captions | Sans 500 |
| `--text-2xs` | 11px | Eyebrow / legal | Sans 600, `0.14em`, UPPERCASE |

### Editorial rules (measurable)
- **Eyebrows / labels:** UPPERCASE, `--tracking-wider`/`widest`, gold-700 or ink-500. This is the "ARTISAN PATISSERIE" voice.
- **Headings:** Fraunces, sentence case (not caps), `text-wrap: balance`.
- **Body:** max measure `68ch`; never full-bleed text. Leading 1.7.
- **Script usage — allowed ONLY for:** the logo, a single decorative word per page (e.g., a section flourish like *"thank you"*), gift-message previews. **Never** for headings, buttons, navigation, body, or any text < 28px. Always pair with an accessible text equivalent if meaningful.
- **Numerals:** Fraunces has proportional & tabular; use **tabular** (`font-variant-numeric: tabular-nums`) for prices, quantities, timelines.
- **Widows/orphans:** headings use `text-wrap: balance`; body uses `text-wrap: pretty`.

### Accessibility notes
- Minimum body 16px; reading body 18px. Never below 12px for meaningful text.
- Line length 45–75 chars. Leading ≥ 1.5 for body (WCAG 1.4.12 spacing-safe).
- Respect user font-size: all sizes in `rem`. No `px` font sizes in components.
- Script text that conveys meaning must have a non-script accessible label.

### Developer notes
```ts
// next/font — self-hosted, variable, swap, subset
import { Fraunces, Hanken_Grotesk } from "next/font/google";
export const display = Fraunces({
  subsets:["latin"], axes:["opsz","SOFT","WONK"], display:"swap",
  variable:"--font-display",
});
export const sans = Hanken_Grotesk({
  subsets:["latin"], display:"swap", variable:"--font-sans",
});
// Petit Formal Script: load `weight:"400"`, subset to used glyphs, lazy where possible.
```
- Apply Fraunces expressive axes via `font-variation-settings:"opsz" 40,"SOFT" 4,"WONK" 1;` on display classes.
- Preload the two primary families; **do not** preload the script.

### Future scalability
Fraunces + Hanken cover Latin. For Tamil support (local market), add **Mukta
Malar** or **Catamaran** as `--font-sans-tamil` and switch by `:lang(ta)` — do
not restyle components.

---

## 3. Spacing & vertical rhythm

### Purpose
Whitespace is the brand's primary luxury device; it must be systematic, not eyeballed.

### Scale (4px base, 8px rhythm)
`--space-1…64` = 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192, 256.

### Usage guidance
| Context | Token |
|---|---|
| Icon ↔ label gap | `--space-2` (8) |
| Inside buttons/inputs (x-padding) | `--space-4`/`--space-6` |
| Card padding | `--space-6`/`--space-8` |
| Stack between related items | `--space-4` |
| Between sub-sections | `--space-12`/`--space-16` |
| **Between page sections** | `--section-y` (64→128, fluid) |
| Hero breathing room | `--section-y-grand` (96→192) |

**Rule:** section spacing only ever uses the three `--section-y*` tokens. Do not
compress section spacing to fit content above the fold — reflow instead.

### Accessibility
Generous spacing aids readability and hit-targets. Maintain ≥ 8px between
adjacent interactive controls; ≥ 24px between distinct interactive groups.

### Developer notes
Use owl-selector stacks or `gap`. Prefer `gap` over margins for predictability:
`.stack{display:flex;flex-direction:column;gap:var(--space-4)}`.

---

## 4. Grid & layout

### Purpose
A consistent editorial skeleton so every page feels intentionally composed.

### Grid
- **12 columns**, gap `--grid-gap` (16→24px), page gutter `--gutter` (16→32px).
- **Containers:** `prose` 672 · `narrow` 960 · `content` 1200 (default) · `wide` 1440 (full-bleed editorial).
- **Break-out:** editorial pages may break images to `wide`/full-bleed while text stays in `content`/`prose`.

### Breakpoints
| Name | Min width | Layout intent |
|---|---|---|
| base | 0 | 1 col, stacked, generous gutters |
| `sm` | 640 | 1–2 col |
| `md` | 768 | 2 col, nav condenses to drawer below this |
| `lg` | 1024 | 12-col editorial grid active |
| `xl` | 1280 | container maxes at 1200 content |
| `2xl` | 1536 | wide editorial break-outs |

### Canonical layouts
- **Editorial split:** 6/6 or 7/5 image+text, alternating sides down the page.
- **Product grid:** 2 col (base) → 3 col (`md`) → 4 col (`lg`) with `--grid-gap`.
- **Centered prose:** `prose` container for journal/policies/FAQ.
- **Full-bleed hero:** image to viewport edges, content in `content` container.

### Accessibility / responsive notes
Reading order = DOM order at every breakpoint (no CSS reordering that breaks
tab/logical order). Test at 320px (no horizontal scroll) and 400% zoom (WCAG 1.4.10 reflow).

### Developer notes
Use CSS Grid `grid-template-columns: repeat(12, minmax(0,1fr))` inside a
`.container`. Provide a `<Section>` primitive that applies `--section-y` + container width as props.

---

## 5. Radius

### Intent
Editorial sharpness. UI corners are subtle; imagery is softer; pills for
friendly CTAs (WhatsApp).

| Token | Value | Use |
|---|---|---|
| `--radius-sm` 4px | default controls (inputs, small buttons) |
| `--radius-lg` 12px | cards, panels |
| `--radius-image` 14px | photography |
| `--radius-xl` 16px | large media, modals |
| `--radius-pill` 999px | pills, chips, WhatsApp FAB, filter tabs |
| `--radius-none` 0 | hairline frames (notched-corner motif instead of rounding) |

**Rule:** never mix >2 radii in one component. Hairline "frame" decorations stay
sharp (0) and express corners via the notched art-deco motif, not rounding.

---

## 6. Elevation & shadows

### Intent
Luxury = flat + hairlines + whitespace. Shadows are **soft, warm-tinted, low**,
used sparingly to lift interactive/floating elements only.

| Token | Use |
|---|---|
| `--shadow-xs/sm` | resting cards, inputs (barely there) |
| `--shadow-md` | popovers, dropdowns |
| `--shadow-lg` | modals, drawers |
| `--shadow-lift` | **product-card hover only** |
| `--shadow-focus` | 2-ring focus indicator |
| `--shadow-inset-hair` | the gold hairline "frame" inset |

**Rule:** resting content prefers a **hairline border** over a shadow. A shadow
appears mainly on *hover/float/overlay*. Never stack >1 shadow (except focus).

### Accessibility
Focus is a **shadow ring + offset**, not a shadow the user must infer. See A11y chapter.

---

## 7. Opacity, blur, scrim

| Token | Use |
|---|---|
| `--opacity-8` | botanical watermark illustrations (the lily) |
| `--opacity-40` | disabled controls, dim scrims |
| `--blur-lg` (24px) | sticky-nav "glass" on scroll |
| `--scrim` | text-over-image legibility overlay (ink 45%) |

**Rule:** any text placed over a photograph must sit on `--scrim` (or a gradient
scrim) that guarantees ≥ 4.5:1 against the lightest area of the image.

---

## 8. Z-index

`base 0 · raised 10 · sticky 100 · drawer 200 · float 300 · modal 400 ·
popover 500 · toast 600 · max 9999`. Never invent z-index values — use tokens so
the stacking contract is global and predictable.

---

### Changelog
- **1.0** — Foundations established from the 2026 identity assets.
