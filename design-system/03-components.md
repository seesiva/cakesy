# 03 · Component Library

Every component below carries the standard spec header:
**Purpose · Variants · States · Spacing/Sizing · Responsive · Accessibility ·
Motion · Developer/Implementation notes.** Built on shadcn/ui primitives,
restyled to Cakesy tokens. No component may introduce off-token values.

**Global component contract (Definition of Done):** tokens-only · keyboard
operable · visible focus (`--shadow-focus`) · AA contrast · ≥44px touch target
for interactive elements · reduced-motion honored · works at all 5 breakpoints.

---

## 1. Navigation (Header)

- **Purpose:** Quiet, boutique-style wayfinding; recedes so photography leads.
- **Variants:** (a) Transparent-over-hero (home) · (b) Solid cream (inner pages) · (c) Condensed sticky (post-scroll) · (d) Mobile drawer.
- **Anatomy:** left = primary lockup (or monogram when condensed); center/right = links (Menu · Collections · About · Journal · Contact); right = WhatsApp order button + cart.
- **States:** default · scrolled (88→64px, `backdrop-blur(24px)`, hairline bottom, `--shadow-sm`) · link hover (gold underline wipe, `--dur-fast`) · active link (gold underline persistent) · focus (ring).
- **Spacing/Sizing:** height 88px (top) / 64px (sticky); gutter `--gutter`; link gap `--space-8`; label `--text-sm` `--tracking-wide` uppercase.
- **Responsive:** ≥`md` inline links; <`md` → hamburger opens right **Drawer** (see §16). Logo centers on mobile.
- **Accessibility:** `<header><nav aria-label="Primary">`; current page `aria-current="page"`; skip-link ("Skip to content") first in DOM; drawer traps focus, `Esc` closes, restores focus to trigger; hamburger `aria-expanded`/`aria-controls`.
- **Motion:** see Sticky nav + Drawer in Motion §3. Transparent→solid crossfades on scroll threshold 64px.
- **Dev notes:** `position: sticky; top:0; z-index:var(--z-sticky)`. Use `IntersectionObserver` sentinel (not scroll listener) to toggle `data-scrolled`. Transparent variant requires a top scrim gradient over the hero for logo contrast.

---

## 2. Hero

- **Purpose:** First impression — "you've walked into a patisserie."
- **Variants:** (a) Full-bleed image + overlaid text (home) · (b) Editorial split (image left/right, text opposite) · (c) Type-forward (cream ground, oversized Fraunces + a single engraving) · (d) Seasonal (see blueprints).
- **Content slots:** eyebrow (uppercase label) · display headline (`--text-hero`) · one-line subhead (`--text-lg`) · primary CTA + WhatsApp CTA · optional trust line ("Handcrafted in Coimbatore since 2019").
- **States:** image loading (blur-up + reserved aspect box, no CLS) · loaded.
- **Spacing/Sizing:** min-height `clamp(560px, 80vh, 820px)`; content max `content`; headline measure ≤ 16ch.
- **Responsive:** text overlay bottom-left (base) → left-aligned column (`lg`). Image art-direction: portrait crop mobile, landscape desktop (`<picture>`).
- **Accessibility:** headline is the page's single `<h1>`; hero image `alt` describes the product ("Dark chocolate ganache gateau with fresh cherries"); text sits on `--scrim` for contrast; CTAs are real `<a>`/`<button>`.
- **Motion:** Curtain (first load) → editorial reveal for text (stagger) → subtle 4% parallax on image (disabled under reduced-motion).
- **Dev notes:** `next/image` `priority`, `sizes="100vw"`, provide LQIP `blurDataURL`. Never lazy-load the hero (it's the LCP element).

---

## 3. Buttons

- **Purpose:** Actions, in a restrained hierarchy.
- **Variants:**
  | Variant | Look | Use |
  |---|---|---|
  | **Primary** | Ink-navy fill (`--color-primary`), cream text | Main action (Order, Add to cart) |
  | **Secondary** | Transparent, `1px` ink border, ink text | Alternate action |
  | **Ghost** | No border, ink text, hover cream-200 wash | Low-emphasis / in-card |
  | **WhatsApp** | Pill, brand-green `#25D366`-adjacent but tokenized, white text + icon | Order-on-WhatsApp |
  | **Link** | Text + gold underline wipe | Inline navigation |
  > Gold is **not** a text-button fill (contrast). A gold "accent" button, if
  > ever needed, uses ink-900 text on `--gold-500` at ≥16px semibold and passes 3:1 — reserve for decorative marketing only.
- **States:** default · hover (bg darken to `--color-primary-hover`) · active/press (`scale(.98)`) · focus-visible (`--shadow-focus`) · disabled (`ink-300`, 0.4 opacity, `aria-disabled`, no pointer) · loading (spinner replaces label, width locked, `aria-busy`).
- **Sizing:** sm 36 / md 44 / lg 56px height; x-padding `--space-5/6/8`; label `--text-sm/base` weight 600, `--tracking-wide`; icon 20px, gap `--space-2`; radius `--radius-sm` (pill for WhatsApp/chips).
- **Responsive:** full-width on mobile forms; auto width otherwise. Min 44×44 always.
- **Accessibility:** real `<button>`/`<a>`; never color-only state; focus ring always visible; loading announces via `aria-live` polite; icon-only buttons require `aria-label`.
- **Motion:** hover `--dur-fast`; press `--ease-spring` micro; underline wipe on link/nav.
- **Dev notes:** single `<Button variant size loading asChild>` API (shadcn + `cva`). `asChild` lets it wrap `next/link`. Lock width during loading to prevent reflow.

---

## 4. Forms & Inputs

- **Purpose:** Order forms, contact, gift messages — calm and trustworthy.
- **Components:** text input · textarea · select · combobox · date/time picker (delivery) · quantity stepper · radio/checkbox · switch · file upload (reference cake photo) · OTP (WhatsApp verify).
- **Variants:** default (outlined) · filled (cream-200 ground, for busy pages).
- **States:** default · focus (border `--color-focus` + `--shadow-focus`) · filled · error (danger border + message + `aria-invalid`) · success (subtle) · disabled · read-only.
- **Anatomy:** label (always visible, `--text-sm` medium, `--space-2` above field) · field (h 44–56, radius `--radius-sm`, `1px` border, `--space-4` x-padding) · helper text (`--text-xs`, ink-500) · error text (`--text-xs`, danger, icon).
- **Sizing/Spacing:** field height 48px default; vertical gap between fields `--space-5`; group gap `--space-8`.
- **Responsive:** single column always (never side-by-side inputs on mobile); labels above (never placeholder-as-label).
- **Accessibility:** every field has a visible `<label for>`; errors linked via `aria-describedby`; `aria-invalid` on error; required marked in text ("Required") not just `*`; validation on blur + submit, never on keystroke; error summary at top on submit with in-page anchors; touch targets ≥ 44px; stepper buttons have `aria-label` ("Increase quantity").
- **Motion:** label/border transition `--dur-base`; error text reveal-up `--dur-slow`; no shake animations.
- **Dev notes:** `react-hook-form` + `zod`; controlled shadcn inputs. Date picker: disable past dates + honor kitchen lead-time (e.g., 24–48h). Autocomplete attributes (`name`, `tel`, `email`, `street-address`). Indian phone mask `+91`.

---

## 5. Cards (base)

- **Purpose:** Container primitive for product/category/journal/testimonial.
- **Variants:** elevated (hairline + `--shadow-sm`) · flat (hairline only) · image-top · image-full (text overlaid on `--scrim`).
- **States:** rest · hover (`--lift-2` + `--shadow-lift`) · focus-within (ring) · pressed.
- **Spacing/Sizing:** padding `--space-6`; radius `--radius-lg`; image radius `--radius-image`; internal stack gap `--space-3`.
- **Accessibility:** entire card clickable → wrap in one `<a>` with a single accessible name; avoid nested interactive traps (use the "card-link" pattern: stretched-link pseudo-element, secondary actions with higher z-index).
- **Motion:** hover lift + inner image `scale(1.03)` with `overflow:hidden`.
- **Dev notes:** `<Card as="article">`; provide `<Card.Media><Card.Body><Card.Footer>` slots.

---

## 6. Product Card

- **Purpose:** Sell one cake/dessert with editorial restraint (not a busy catalog tile).
- **Anatomy:** photo (4:5 portrait) · name (Fraunces `--text-xl`) · one-line descriptor (ink-500, `--text-sm`) · price (tabular-nums) · optional tags (Eggless · Bestseller) · Add / View action.
- **Variants:** grid (default) · featured (2-col span, larger) · list (menu view row).
- **States:** rest · hover (lift + image zoom + reveal secondary action) · out-of-stock (image desaturated 60%, "Made to order" or "Sold out" chip, action disabled) · loading (skeleton §17).
- **Spacing/Sizing:** image radius `--radius-image`; body padding `--space-5`; name→price gap `--space-2`.
- **Responsive:** 2/3/4-up (base/`md`/`lg`); image aspect fixed to prevent CLS.
- **Accessibility:** name is the link; price + tags announced; "Add to cart" separate button with `aria-label` including product name; stock status in text not color-only.
- **Motion:** engraving/photo blur-up load; hover per Motion §3; add-to-cart spring.
- **Dev notes:** price/tags from CMS; `next/image` `sizes` per breakpoint; tags are a small `<Badge>` set.

---

## 7. Category Card

- **Purpose:** Route into Menu sections (Signature · Fruit · Brownies · Desserts · Cookies) using the **engraving illustrations**.
- **Anatomy:** engraving illustration (blue-ink on cream) · category name (Fraunces) · count ("12 creations") · gold hairline frame on hover.
- **Variants:** illustration-led (default) · photo-led (seasonal).
- **States:** rest · hover (hairline frame draws in + illustration `scale(1.02)` + gold underline) · focus.
- **Sizing:** square or 4:5; illustration centered with `--space-8` breathing room.
- **Accessibility:** whole card link, accessible name = category + count.
- **Motion:** engraving draw-on first reveal; hairline-frame wipe on hover.
- **Dev notes:** illustrations are inline SVG (for draw-on) or optimized `.svg`; keep `currentColor` for ink so theming works.

---

## 8. Collections

- **Purpose:** Curated groupings (Celebration · Corporate Gifting · Festive · Signatures).
- **Anatomy:** full-bleed or 7/5 editorial hero per collection + short story + product grid.
- **Variants:** hero-editorial · masonry gallery · lookbook (scroll-snap horizontal on desktop, disabled/stacked on mobile).
- **States/Motion:** editorial reveal per block; horizontal scroll-snap with keyboard support.
- **Accessibility:** horizontal scrollers are `role="region"` + `aria-label`, keyboard-scrollable, with visible scrollbar affordance; provide prev/next buttons.
- **Dev notes:** `scroll-snap-type:x mandatory`; each item `scroll-snap-align:start`; never trap vertical scroll.

---

## 9. Testimonials

- **Purpose:** Trust via real customer voice (heritage of referrals).
- **Anatomy:** quote (Fraunces italic, `--measure-tight`) · attribution (name, occasion, ink-500) · optional small photo · star rating (icons + text "5 out of 5").
- **Variants:** single spotlight · 3-up grid · slow auto-marquee (pauses on hover/focus, off under reduced-motion).
- **States:** rest · in-view reveal.
- **Accessibility:** `<figure><blockquote><figcaption>`; rating has text equivalent; carousels pausable + keyboard operable (WCAG 2.2.2).
- **Motion:** gentle reveal-up; marquee `--ease-standard`, pausable.
- **Dev notes:** pull from a `reviews` collection; never fabricate. One decorative gold quotation glyph max.

---

## 10. Timeline (Heritage / "Our Story")

- **Purpose:** Tell the 2019→cloud-kitchen journey — a brand differentiator.
- **Anatomy:** vertical gold hairline spine · year nodes (2019 · 2021 · 2023 · Today) · milestone card (headline + line + optional engraving/photo).
- **Variants:** vertical (default) · alternating left/right (`lg`).
- **States:** node rest · in-view (node fills gold, line draws downward).
- **Accessibility:** ordered list `<ol>`; each milestone a list item with year as heading; the spine is decorative (`aria-hidden`).
- **Motion:** as user scrolls, the spine "draws" (`stroke-dashoffset`) and nodes light up in sequence; instant under reduced-motion.
- **Dev notes:** SVG spine with scroll-linked `pathLength` (Framer `useScroll`), or CSS `@scroll-timeline` progressive-enhanced.

---

## 11. Gallery / Lightbox

- **Purpose:** Show craftsmanship in detail (cake close-ups, packaging).
- **Variants:** masonry · uniform grid · single-product 4-thumb + main.
- **States:** thumb rest/hover · open (lightbox) · zoom.
- **Accessibility:** lightbox = modal dialog (focus trap, `Esc`, arrow keys prev/next, `aria-roledescription="carousel"`), each image `alt`; visible close button ≥44px; background inert.
- **Motion:** shared-element zoom thumb→full (`--dur-cinematic` `--ease-luxe`); backdrop to `--scrim`.
- **Dev notes:** `next/image` with `sizes`; preload neighbor images; trap focus with `@radix-ui/react-dialog` base.

---

## 12. Journal Cards (Craft Journal / blog)

- **Purpose:** Editorial content (recipes-behind, seasonal notes, craft stories) → SEO + brand depth.
- **Anatomy:** 16:9 or 3:2 image · category eyebrow · title (Fraunces `--text-2xl`) · dek (ink-500) · read time + date · author.
- **Variants:** featured (wide, image-left) · standard (image-top) · compact (list).
- **States:** hover (image zoom + title gold underline).
- **Accessibility:** title is the link (`<h3><a>`); meta in `<time datetime>`.
- **Motion:** reveal-up on scroll; hover zoom.
- **Dev notes:** MDX content; auto read-time; OG image per article (see SEO).

---

## 13. FAQ (Accordion)

- **Purpose:** Answer ordering/delivery/customization questions; reduce WhatsApp load.
- **Anatomy:** question row (`--text-lg`, chevron) · answer panel (body prose).
- **Variants:** single-open · multi-open. Grouped by topic (Ordering · Delivery · Customization · Payment · Allergens).
- **States:** collapsed · expanded (chevron 180°, panel revealed) · focus.
- **Accessibility:** proper disclosure pattern — `<button aria-expanded aria-controls>` + region; one tab stop per question; content keyboard reachable; not `<details>` if animation needed (use Radix Accordion).
- **Motion:** height+opacity `--dur-slow`; chevron rotate.
- **Dev notes:** Radix Accordion; measure height via CSS grid `grid-template-rows:0fr→1fr` trick (no JS height calc).

---

## 14. Footer

- **Purpose:** Calm close + utility (contact, hours, order, socials, policies).
- **Anatomy:** ink-navy or deep-cream ground; columns (Explore · Collections · Support · Contact); primary lockup or monogram; WhatsApp + Instagram + phone (`+91 8015307423`); address (Coimbatore); hours; newsletter (single email field); policy links; "Handcrafted since 2019" line; ⓒ + credits.
- **Variants:** full (home/inner) · minimal (checkout/thank-you).
- **States:** link hover (gold underline); newsletter submit (loading/success/error).
- **Accessibility:** `<footer>`; nav landmarks labeled; newsletter proper labeled form; sufficient contrast on chosen ground (if ink-navy, use cream text = AAA).
- **Motion:** reveal-up on enter; no looping.
- **Dev notes:** business info (NAP) from a single config → also feeds LocalBusiness schema (SEO chapter). Keep consistent everywhere.

---

## 15. WhatsApp CTA & Floating elements

- **Purpose:** WhatsApp is the primary ordering channel for this market — must be ever-present but never obtrusive.
- **Variants:** (a) inline pill button · (b) floating action button (FAB) bottom-right.
- **Anatomy (FAB):** 56px pill/circle, WhatsApp glyph, optional label on hover ("Order on WhatsApp"), gentle `--shadow-lg`.
- **States:** rest · hover (label expands, `--dur-slow`) · focus · scrolled (stays; yields to cookie/consent + drawers via z-index).
- **Placement:** `position:fixed; bottom:var(--space-6); right:var(--space-6); z-index:var(--z-float)`. Avoid overlapping footer CTAs (hide when footer in view, optional).
- **Accessibility:** real link to `https://wa.me/918015307423?text=…` with `aria-label`; 44×44+; not the only path to order (form fallback); does not trap focus.
- **Motion:** appears after hero (fade+rise) `--dur-slow`; label expand on hover; **no pulsing/attention loops** (violates restraint + WCAG 2.2.2).
- **Dev notes:** prefill message with product/collection context when launched from a product page. Respect reduced-motion.

---

## 16. Modals & Drawers

- **Purpose:** Focused tasks — cart drawer, mobile menu, quick-view, gift-message, image lightbox.
- **Variants:** center modal (dialogs, confirmations) · right drawer (cart, mobile nav) · bottom sheet (mobile filters).
- **States:** closed · opening · open · closing.
- **Anatomy:** scrim (`--scrim`, click-to-close) · panel (`--color-surface-raised`, `--shadow-lg`, radius `--radius-xl` modal / 0 on drawer edge) · header with title + close (≥44px) · body (scrolls) · footer actions.
- **Accessibility:** `role="dialog" aria-modal="true"` + labelled by title; **focus trap**; `Esc` closes; focus returns to trigger; background `inert`/`aria-hidden`; scroll-lock body; announce open via focus move to heading.
- **Motion:** modal: scrim fade + panel scale .98→1 (`--dur-slow`); drawer: slide from edge (`--ease-entrance`) + scrim fade; exit `--ease-exit`. Reduced-motion → instant.
- **Dev notes:** Radix Dialog base. Preserve scroll position on close. Cart drawer updates live region on qty change.

---

## 17. Loading states & Skeleton screens

- **Purpose:** Preserve calm and prevent layout shift while content loads.
- **Variants:** skeleton (content-shaped placeholders) · spinner (inline, actions) · progress (route transitions) · blur-up (images).
- **Rules:** **skeletons for content**, **spinners only for user-triggered actions**. Skeletons must match final layout dimensions exactly (no CLS). Shimmer = gold-tinted sheen, 1.4s, off under reduced-motion (static placeholder instead).
- **Accessibility:** `aria-busy="true"` on loading region; announce completion politely; spinner has `role="status"` + visually-hidden "Loading".
- **Dev notes:** reserve image aspect boxes always; Suspense boundaries per section; route progress via a thin gold top bar (`--dur-base`).

---

## 18. 404 & Empty states

- **404:** warm, on-brand — engraving of an empty cake stand or a single macaron; headline "This page didn't rise." (calm wit, sentence case); primary CTA back to Menu + WhatsApp. Single `<h1>`, real navigation, no dead-ends.
- **Empty states** (empty cart, no search results, empty collection): a small engraving + one supportive line + one clear action. Never a blank screen. E.g. empty cart → "Your box is empty" + "Explore Signatures".
- **Accessibility:** empty state is announced; action is a real control; illustration `aria-hidden` with text carrying meaning.
- **Motion:** gentle fade-in; illustration draw-on once.

---

## 19. Supporting components (specs abbreviated — same contract applies)

| Component | Key spec |
|---|---|
| **Badge / Tag** | Pill, `--text-xs` uppercase `--tracking-wide`; variants: neutral (cream-300), accent (gold outline), status (success/danger). Eggless, Bestseller, New, Seasonal. |
| **Chip / Filter** | Pill toggle, selected = ink fill + cream text; multi-select filters on Menu; keyboard + `aria-pressed`. |
| **Price** | tabular-nums, `₹` prefix, strike-through for compare-at (with `aria-label` "was ₹X, now ₹Y"). |
| **Rating** | Gold stars + hidden text "4.9 out of 5 (120 reviews)". |
| **Quantity stepper** | −/qty/+ ; 44px targets; `aria-live` on value; min 1. |
| **Breadcrumb** | `nav[aria-label=Breadcrumb]` + ordered list; gold `/` separators (decorative). |
| **Tooltip** | Radix; `--text-xs`; never the only source of essential info; dismissible, hover+focus. |
| **Toast** | bottom, `--ease-spring`, `role=status`, 5s, pause on hover/focus, max 1 visible. |
| **Divider** | gold hairline (`--color-hairline`) or ink 8%; decorative `role=separator` or `aria-hidden`. |
| **Pagination** | numbered + prev/next; `aria-current=page`; 44px targets. |
| **Newsletter** | single email field + button; success replaces form with a gracious line. |

---

## 20. Component naming & file conventions
- One component per folder: `Button/{Button.tsx, Button.stories.tsx, index.ts}`.
- Variants via `cva`; props typed; no inline styles; tokens via Tailwind classes or CSS vars.
- Every component ships a Storybook story covering all variants/states + an a11y (axe) check + a reduced-motion snapshot.

### Changelog
- **1.0** — Full component library defined against the token system.
