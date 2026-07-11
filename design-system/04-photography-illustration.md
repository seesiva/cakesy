# 04 · Photography & Illustration Systems

Photography is the hero of Cakesy. Illustration is its signature. This chapter is
written so a **photographer can shoot** and a **designer can place assets**
without further direction.

---

## PART A — PHOTOGRAPHY SYSTEM

### Purpose
Make every cake look handmade, precious, and delicious — evidence of craft, not a
catalog. Photography carries 70% of the brand's premium perception.

### Design intent — the "quiet daylight patisserie" look
Soft natural light, warm-neutral palette, generous negative space, a single hero
subject per frame. Editorial stillness over busy food-styling.

### 1. Lighting
- **Source:** large soft **window/north light**, single direction, feathered.
- **Direction:** **side-back light (kicker) at ~45–135°** to reveal texture (crumb, ganache sheen, sugar).
- **Fill:** subtle bounce (white/foam board) to keep shadows open but present. Shadow ratio ~2:1 (soft, not flat, not dramatic).
- **Quality:** diffused; **no on-camera flash, no hard speculars, no colored gels.**
- **Mood:** bright-but-warm; shadows are soft and warm-gray, never blue/cold.

### 2. Composition
- One hero subject; rule-of-thirds or centered-with-air.
- **≥ 40% negative space** in hero/marketing frames (whitespace = luxury).
- Leading room on the side where UI text will overlay (shoot **left-** and **right-weighted** variants for flexible art-direction).
- Layers: hero + one supporting prop + clean ground. Never clutter.

### 3. Lens & camera
- **Lenses:** 50mm & 85–100mm macro (full-frame equiv). 50mm for lifestyle/context, 100mm macro for texture close-ups.
- **Aperture:** f/2.8–f/5.6 — shallow enough for a soft fall-off, deep enough that the hero is fully sharp. Avoid ultra-thin f/1.4 (loses the cake).
- **Angles (shot the same product at these):**
  | Angle | Use |
  |---|---|
  | **45°** (three-quarter) | Default hero — shows form + top |
  | **Straight-on (0°/eye-level)** | Layer/cross-section, drips, height |
  | **Top-down (90°)** | Grids, sets, packaging flat-lays |
  | **Macro detail** | Texture crop (crumb, sprinkle, gold leaf) |
- **Perspective:** slight compression (longer lens), no wide-angle distortion.

### 4. Backgrounds, props, textures
- **Backgrounds:** the brand cream/porcelain (`#FBF7F0`–`#F7EFDC`), warm plaster, unglazed ceramic, pale linen, aged marble, light oak. **No** bright colors, no busy patterns, no dark moody slate (off-brand).
- **Surfaces:** matte ceramic cake stands, brass/gold cutlery (echo the gold), linen napkins in cream/dusty-blue, muted stoneware.
- **Props:** sparing — a single sprig, a knife mid-slice, crumbs suggesting a served slice, a length of linen. Props support story, never crowd.
- **Textures:** natural, tactile, matte. Introduce the gold only as small real accents (brass, gold leaf), never as a filter.

### 5. Food styling
- **Real, honest, handcrafted** — slight asymmetry and human touch preferred over robotic perfection.
- Fresh garnish, visible crumb, a genuine slice or bite to imply taste.
- Ganache/glaze with natural sheen (styled, not sprayed-glossy).
- No inedible tricks that misrepresent the product (honesty principle).

### 6. Editing, color grading, output
- **White balance:** warm-neutral (~5200–5600K); whites stay warm-white, not blue.
- **Grade:** lift shadows slightly, gentle highlight roll-off, low-medium contrast, **desaturate greens/blues slightly**, keep **appetite reds/golds/browns rich but natural.** Match the palette's warmth.
- **Consistency:** one LUT/preset library ("Cakesy Daylight") applied to all product imagery. Skin/food tones consistent across the catalog.
- **Never:** heavy HDR, teal-orange, vignettes, fake bokeh overlays, oversharpening.
- **Output specs (engineering handoff):**
  | Use | Aspect | Master | Delivery |
  |---|---|---|---|
  | Hero (full-bleed) | 16:9 + 4:5 crop | ≥ 4000px long edge | AVIF/WebP, `srcset` 640–2560 |
  | Product card | 4:5 | ≥ 2000px | AVIF/WebP |
  | Journal | 3:2 / 16:9 | ≥ 2400px | AVIF/WebP |
  | Packaging/detail | 1:1 | ≥ 2000px | AVIF/WebP |
  - Deliver an LQIP/blur placeholder per image. Provide left- & right-weighted hero variants. Color profile sRGB.

### 7. Shot-list categories (deliverables per product)
1. **Hero 45°** (left- & right-weighted) · 2. **Straight-on cross-section** ·
3. **Top-down** · 4. **Macro texture** · 5. **Packaging** (closed + open box) ·
6. **Lifestyle** (hands slicing/serving, a celebration table) · 7. **Scale**
(with a cup/hand for size reference).

### 8. Mood-board keywords (for photographer briefing)
*Boutique European patisserie · quiet morning light · warm plaster & marble ·
matte ceramic · brass accents · negative space · editorial stillness · honest
handmade · Kinfolk/Cereal-magazine restraint.*
**Anti-references:** food-delivery flat-lays, saturated hero shots, dark moody
"gourmet" slate, glossy stock cake photos, cluttered dessert tables.

### 9. Accessibility & performance notes
- Every content image needs descriptive `alt`; decorative-only images `alt=""`.
- Text is **never baked into** photos (localization + a11y) — overlay live text.
- Compress to hit LCP budget (hero < 200KB after AVIF where possible); see SEO/perf chapter.

### 10. Future scalability
The "Cakesy Daylight" grade + shot-list template lets any future photographer
match the catalog exactly. Seasonal campaigns keep the light & grade; only props
change (e.g., festive brass diya for Diwali) — never the color science.

---

## PART B — ILLUSTRATION & ICON SYSTEM

The **blue-ink engraving illustrations** are Cakesy's most ownable asset. They are
systematized here — not redrawn.

### Purpose
Provide a distinctive, heritage-signalling graphic layer for category cards,
empty/404 states, section flourishes, packaging, and the loading curtain —
without competing with photography.

### Design intent
Vintage **copperplate-engraving / etching** style: fine cross-hatch line work,
single-ink, rendered in **ink-navy `--blue-700`** on cream, evoking old patisserie
recipe books and hand craft.

### 1. Style rules (measurable)
- **Technique:** engraving/etching cross-hatch; consistent line density and stroke logic across the set.
- **Ink:** single color = `currentColor` mapped to `--blue-700` (light theme) / `--gold-400` (dark). Never full black; never gradients.
- **Stroke weight:** normalize the set to a shared hairline scale (e.g., 0.75–1.25px optical at display size); thin details must survive at small sizes or be simplified.
- **Detail budget:** highly detailed at ≥ 240px; provide **simplified variants** for ≤ 96px (icons/badges) so hatching doesn't turn to mud.
- **Background:** transparent; always sits on cream/porcelain, never on a busy photo.

### 2. Usage & placement
| Context | Illustration role |
|---|---|
| Category cards | The primary visual (cake/brownie/cookie/dessert-cup/fruit-gateau engravings) |
| Empty / 404 states | A single supportive engraving (empty stand, lone macaron) |
| Section flourishes | Small motifs (whisk, sprig, sliced-cake) as dividers |
| Loading curtain | The **whisk monogram** draws on |
| Packaging & print | Full-detail engravings |
| Watermark | Botanical **lily** at `--opacity-8` behind editorial sections |

**Placement rules:** one engraving focal point per section max; keep `--space-8`
breathing room around it; never overlap engraving on photography; never recolor
outside the palette; never add shadows/3D/gradients.

### 3. Scale & opacity tokens
- Foreground engravings: full opacity, `--blue-700`.
- Decorative botanical watermark: `--opacity-8` (0.08), behind content, `aria-hidden`.
- Hairline "frame" motif (from the invitation): `--color-hairline` (gold-300), 1px, notched art-deco corners, radius 0.

### 4. The whisk monogram (brand mark motif)
- Single-line/engraving whisk that forms the wordmark's ascender.
- Standalone uses: favicon/app-icon, loading curtain, order-tracking avatar, section flourish.
- Provide as clean vector with an outline path (fills) **and** a stroke path (for the draw-on animation).

### 5. Iconography (UI icons — separate from engravings)
- **UI icons are NOT engravings** (engravings are illustration/decoration). UI uses a **consistent line icon set**: 1.5px stroke, 24px grid, rounded joins, `currentColor`.
- **Recommended set:** **Lucide** (matches Fraunces/Hanken warmth, MIT-licensed, tree-shakeable) — restyled to 1.5px, `--color-text`.
- Sizes: 16 / 20 / 24 / 32px on the 4px grid. Interactive icons live in ≥44px targets.
- Never mix icon families. Never use filled + line icons together in one view.

### 6. Accessibility notes
- Decorative illustrations/icons: `aria-hidden="true"` / `alt=""`; meaning lives in adjacent text.
- Informational icons: `role="img"` + `aria-label`, or a visually-hidden text label.
- Engraving contrast: ink-navy on cream ≈ 9:1 (passes as non-text and as meaningful graphics, WCAG 1.4.11).

### 7. Developer notes
- Ship engravings as **optimized inline SVG** (SVGO) using `currentColor`; this enables theming + the draw-on animation (`stroke-dasharray`/`offset`).
- Two files per engraving: `-detail.svg` (large) and `-simple.svg` (small). Choose by container size.
- Icons via `lucide-react`, `strokeWidth={1.5}`, `className="size-6 text-text"`.
- Botanical watermark as a background SVG at `opacity:.08`, `pointer-events:none`, `aria-hidden`.

### 8. Future scalability
Commission new engravings **only** from the same illustrator/style guide (line
density, single-ink, cross-hatch logic). Maintain a locked SVG library with the
detail/simple pairs so the set never drifts. New categories = new engravings in
the identical style; never mix in a different illustration language.

### Changelog
- **1.0** — Photography direction + engraving/icon systems formalized from assets.
