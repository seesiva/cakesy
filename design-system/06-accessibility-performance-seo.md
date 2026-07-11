# 06 · Accessibility · Performance · SEO

The craftsmanship principle applies to what users don't see. Slow, inaccessible,
or invisible-to-search pages subtract craftsmanship. This chapter is the
non-negotiable engineering contract.

---

## PART A — ACCESSIBILITY (WCAG 2.2 Level AA)

### Purpose
Everyone — keyboard, screen-reader, low-vision, motor-impaired, reduced-motion —
experiences the same boutique quality.

### 1. Contrast (1.4.3 / 1.4.11)
- Body text ≥ **4.5:1**; large text (≥24px or ≥18.66px bold) ≥ **3:1**; UI
  components & meaningful graphics ≥ **3:1**.
- Enforced by the color decisions in `01-foundations.md`: **gold is accent-only**;
  text uses ink/blue-700/gold-700. Text over images sits on `--scrim`.
- **CI gate:** a token-pair contrast test + axe-core run must pass before merge.

### 2. Focus (2.4.7 / 2.4.11 / 2.4.13)
- **Every** interactive element shows `--shadow-focus` (2-ring: cream + blue-400),
  `2px` ring, `2px` offset — visible in light & dark.
- `:focus-visible` (not `:focus`) so mouse users aren't distracted; keyboard users always see it.
- Focus is **never obscured** by sticky nav/FAB (2.4.11) — scroll-margin on targets.
- Focus order = DOM order = visual order.

### 3. Keyboard (2.1.1 / 2.1.2)
- Full operability without a mouse; no keyboard traps (except intentional modal traps that `Esc` releases).
- Skip-to-content link is the first focusable element.
- Custom controls (accordion, tabs, stepper, dialog, combobox) follow APG patterns (use Radix which implements them).
- Visible focus on carousels/galleries; arrow-key navigation where expected.

### 4. Touch & target size (2.5.8)
- Interactive targets ≥ **44×44px** (`--tap-min`); ≥ 8px spacing between adjacent targets.
- Mobile CTAs full-width; steppers/close buttons meet the minimum.

### 5. Screen readers & semantics
- Landmarks: `header`, `nav[aria-label]`, `main`, `footer`; one `<h1>`/page; ordered headings.
- Images: descriptive `alt`; decorative `alt=""`/`aria-hidden`. Icons meaningful → `aria-label`; decorative → hidden.
- Live regions: cart updates, filters, toasts, form errors via `aria-live` (polite) / `role=status`.
- Forms: visible labels, `aria-describedby` for help/errors, `aria-invalid`, error summary with anchors, autocomplete tokens.
- Name-role-value correct on all custom widgets.

### 6. Motion & cognition
- Honor `prefers-reduced-motion` (global token collapse + JS guards — see Motion chapter).
- No auto-play that can't be paused > 5s (2.2.2); nothing flashes > 3×/s (2.3.1).
- Plain, consistent language; predictable navigation; clear error recovery.

### 7. Zoom & reflow (1.4.4 / 1.4.10)
- Usable at **400% zoom** with no loss of content/function, no horizontal scroll at 320px width.
- All type in `rem`; layouts fluid; no fixed-height text containers that clip.

### 8. Additional 2.2 criteria
- **Dragging (2.5.7):** any drag (e.g., gallery) has a single-pointer/keyboard alternative.
- **Consistent help (3.2.6):** WhatsApp/contact in the same place site-wide.
- **Redundant entry (3.3.7):** don't re-ask info within a flow; prefill.
- **Accessible authentication (3.3.8):** no cognitive-test logins; OTP via WhatsApp; allow paste.

### 9. Testing checklist (per PR)
`axe-core` clean · keyboard-only pass · VoiceOver/NVDA smoke · 400% zoom · 320px
width · reduced-motion pass · contrast verified · focus-visible everywhere.

---

## PART B — PERFORMANCE (Core Web Vitals)

### Targets (75th percentile, mid-tier Android — the local market device)
| Metric | Target |
|---|---|
| **LCP** | < 2.0s (budget), ≤ 2.5s hard |
| **INP** | < 200ms |
| **CLS** | < 0.1 (aim 0) |
| **TTFB** | < 0.8s |
| JS (initial, gzip) | < 130KB |
| Hero image (AVIF) | < 200KB |

### 1. Images (biggest lever for a photo-first brand)
- `next/image` everywhere; **AVIF → WebP** with fallback; responsive `srcset`/`sizes`.
- Hero = `priority` + `fetchpriority=high`; everything below the fold `loading="lazy"`.
- Always set width/height or aspect-box → **zero CLS**. LQIP `blurDataURL` blur-up.
- Serve from a CDN/image pipeline (Vercel/Cloudinary). Strip metadata, sRGB.

### 2. Fonts
- Self-host via `next/font` (Fraunces + Hanken variable), `display:swap`, subset `latin` (+`tamil` when needed).
- Preload the 2 primary families; **do not** preload the script (lazy/optional).
- Cap axes to those used; use `size-adjust`/fallback metrics to avoid layout shift.

### 3. JS & rendering
- Server Components by default; client components only where interactive (`"use client"` minimized).
- Code-split modals/lightbox/gallery/Framer-heavy pieces via `next/dynamic`.
- Framer Motion imported per-component; avoid animating layout properties.
- Route-level streaming/Suspense with skeletons; prefetch on hover/viewport for internal links.

### 4. Delivery
- Static/ISR for menu, collections, journal, policies; edge caching; `stale-while-revalidate`.
- Compression (Brotli), HTTP/2/3, immutable hashed assets.
- Third-party scripts (analytics/pixels) deferred + `next/script strategy="lazyOnload"`; keep count near zero (restraint = fewer trackers).

### 5. Budgets & CI
- Lighthouse CI in the pipeline; fail build if LCP/CLS/INP or bundle budgets regress.
- Track field data (Vercel Speed Insights / CrUX).

---

## PART C — SEO & STRUCTURED DATA

### Purpose
Be discoverable for "artisan cakes Coimbatore", "custom birthday cake Coimbatore",
gifting, and each product — while reading as premium.

### 1. Metadata (Next.js Metadata API, per route)
- Unique `<title>` (`{Page} · Cakesy — Artisan Patisserie, Coimbatore`) and meta description (≤ 155 chars, benefit-led, no keyword-stuffing).
- Canonical URL per page; `noindex` on 404, thank-you, expired seasonal, internal search.
- `lang="en-IN"` (add `hreflang` if a Tamil version ships).

### 2. Open Graph / Twitter
- Per-page OG title/description + a **1200×630** OG image (brand template: product photo + wordmark). Per-article OG for journal. `og:type` (website/article/product), `og:locale=en_IN`.

### 3. Structured data (JSON-LD)
| Schema | Where |
|---|---|
| `Organization` + `LocalBusiness`/`Bakery` | Site-wide (NAP, hours, geo, `sameAs` Instagram, `telephone +91 8015307423`, `priceRange`) |
| `WebSite` + `SearchAction` | Home |
| `BreadcrumbList` | All deep pages |
| `Product` + `Offer` + `AggregateRating` | PDP (real ratings only) |
| `ItemList` | Menu / collection listings |
| `FAQPage` | FAQ (and inline FAQs) |
| `Article`/`BlogPosting` | Journal |
| `Menu`/`MenuItem` | Menu page (patisserie offerings) |
| `Event` | Seasonal/opening events |

- Keep NAP identical across site, schema, footer, Google Business Profile (local SEO consistency).
- Never mark up content not visible on the page; never fake reviews/ratings.

### 4. Content & technical SEO
- Semantic HTML, one H1, descriptive headings, meaningful internal links (Menu ↔ Collections ↔ Journal).
- Descriptive `alt` doubles as image SEO; descriptive, lowercase, hyphenated URLs (`/menu/signature/crimson-velvet`).
- `sitemap.xml` (auto) + `robots.txt`; submit to Search Console.
- Fast, mobile-first, HTTPS, clean CWV (ranking factor).
- Local SEO: Google Business Profile, local keywords in copy naturally, Coimbatore/Tamil Nadu context on Contact/About/Footer.

### 5. Analytics & privacy
- Privacy-first analytics (e.g., Vercel/Plausible); cookie/consent banner **declines non-essential by default** (privacy principle) and is keyboard-accessible.
- No personal data in URLs/query strings.

---

## Definition of Done (site-wide, enforced in CI)
1. Tokens only — no magic values. 2. axe-core clean + manual keyboard/SR pass.
3. AA contrast (automated token-pair test). 4. Visible focus everywhere.
5. Reduced-motion honored. 6. CWV budgets met (Lighthouse CI). 7. Metadata +
JSON-LD present + valid (Rich Results test). 8. Responsive at 320 / sm / md / lg /
xl / 400%-zoom. 9. Matches its page blueprint.

### Changelog
- **1.0** — A11y (WCAG 2.2 AA), performance (CWV), and SEO/schema contract set.
