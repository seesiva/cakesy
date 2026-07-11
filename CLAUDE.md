# CLAUDE.md — Cakesy Bakery Website · Agent Harness & Memory Anchor

> **Read this file fully before any action.** It is the operating contract for
> every autonomous agent (Claude, Cline, Qwen, or otherwise) working in this
> repo. It exists to prevent looping, hallucination, wasted tokens, and
> brand/architecture drift. When a rule here conflicts with a general habit,
> **this file wins.**
>
> Scope note: this file lives at the project root and applies to the entire
> `cakesy/` tree (`assets/`, `design-system/`, `src/`).
>
> **Agent compatibility.** This file is the single source of truth for all
> agents. Because different tools auto-load different rule files, thin pointer
> files re-export it — do not duplicate rules into them:
>
> | Agent | Rules file it reads | Action |
> |---|---|---|
> | Claude / Claude Code | `CLAUDE.md` (this file) | — |
> | Cline | `.clinerules` | defers to this file |
> | Qwen / other | `CLAUDE.md` (point it here) | read this file first |

---

## 1. PROJECT OVERVIEW

**Cakesy** is a Next.js **App Router** website for a premium local artisan bakery
/ cloud kitchen (Coimbatore, Tamil Nadu — "Artisan Patisserie", est. 2019).

Core product surfaces:
- **Menu** — browse signature cakes, fruit cakes, brownies, desserts, cookies.
- **Custom Cake Builder** — configure size, flavor, message, references → quote.
- **Cart** — lightweight client cart; primary checkout handoff is **WhatsApp**.
- **Contact / Ordering** — form + WhatsApp-first ordering (`+91 8015307423`).

The site must read as a **boutique patisserie**, never a food-delivery app.
Brand + UI decisions are already specified — do not re-invent them (see §6).

---

## 2. TECH STACK (fixed — do not substitute without approval)

| Concern | Choice |
|---|---|
| Framework | **Next.js 14+** (App Router) |
| Rendering | **React Server Components by default**; `"use client"` only when interactive |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS** (tokens from `design-system/`) |
| UI primitives | **shadcn/ui** (restyled to Cakesy tokens) |
| State | **Zustand** (lightweight — cart, cake-builder, UI drawers only) |
| Animation | Framer Motion (per `design-system/02-motion.md`) |
| Deploy | Vercel |

Server Components are the default. Reach for a client component only for state,
effects, event handlers, or browser APIs — and keep it as a leaf.

---

## 3. CORE SYSTEM COMMANDS

Run from the project root. Package manager: **npm** (do not switch to pnpm/yarn).

```bash
npm run dev      # Local development server (http://localhost:3000)
npm run build    # Production build — MUST pass before declaring work "done"
npm run lint     # ESLint + type-aware lint — MUST be clean before commit
```

Supporting (use, don't reinvent):
```bash
npm run start        # Serve the production build locally
npx tsc --noEmit     # Type-check only (fast feedback vs. full build)
```

---

## 4. CODE STYLE & ARCHITECTURE RULES

### 4.1 Folder structure (enforced)
```
src/
  app/            # App Router routes, layouts, route handlers ONLY
  components/     # Atomic, isolated UI components (see 4.4)
    ui/           # shadcn primitives (Button, Input, Dialog…)
    sections/     # Page sections (Hero, MenuGrid, Footer…)
  data/           # Static mock/content data ONLY (no JSX, no logic)
  lib/            # Pure helpers, utils, formatters (no React)
  store/          # Zustand stores (cart, builder, ui)
  types/          # Shared TypeScript interfaces/types
```
- Routes contain composition + data fetching, **not** large inline UI.
- No business logic inside `app/` route files beyond wiring.

### 4.2 Data separation (token-saving, mandatory)
- **All pastry/menu data lives strictly in `src/data/menu.ts`** (and siblings like
  `collections.ts`, `faq.ts`). UI components import typed data; they never inline
  product arrays.
- Rationale: keeps components small so agents edit UI **without** re-reading or
  rewriting large data blobs — directly reduces input/output tokens.
- Data files export typed constants only. No JSX, no fetching, no side effects.

### 4.3 Strict typing (no exceptions)
- `tsconfig.json`: `"strict": true`. **No implicit `any`. No `@ts-ignore`** without
  an inline justification comment approved in review.
- **Explicit interfaces** for all domain models in `src/types/`. Canonical shape:

```ts
// src/types/menu.ts
export type Category =
  | "signature" | "fruit" | "brownies" | "desserts" | "cookies";

export type DietTag = "eggless" | "bestseller" | "new" | "seasonal";

export interface MenuItem {
  id: string;              // stable slug, e.g. "crimson-velvet"
  name: string;            // "Crimson Velvet"
  descriptor: string;      // one-line, ink-500 in UI
  category: Category;
  priceINR: number;        // integer rupees; format with tabular-nums
  tags?: DietTag[];
  image?: { src: string; alt: string; blurDataURL?: string };
  available?: boolean;     // false → "Made to order" / "Sold out"
}
```
- Props are typed interfaces; no untyped spreads. Prefer `type`/`interface` over `any`/`unknown` casts.
- Enums-as-unions (string literal unions) over TS `enum`.

### 4.4 Component isolation (anti-giant-file rule)
- **Every UI section is an isolated, atomic component** in its own file/folder:
  `Hero/Hero.tsx`, `MenuGrid/MenuGrid.tsx`, `ProductCard/ProductCard.tsx`.
- One component per file. Target **< ~150 lines**; if larger, split — this keeps
  edits localized so agents never rewrite a massive file to change one section.
- No inline styles; style via Tailwind classes / tokens only (see §6).
- Variants via `cva`; state via props; no prop-drilling deeper than 2 levels
  (use a Zustand store instead).
- Composition over duplication: shared bits become primitives in `components/ui`.

---

## 5. AUTONOMOUS LOOP & TOKEN GUARDRAILS

These four rules are hard constraints. Breaking them wastes budget and causes
loops. If a rule blocks you, **stop and report**, do not improvise around it.

- **Rule 1 — Query the graph before scanning.** Before editing any existing
  component or its relationships, **check the local CodeGraph MCP server** for
  dependents/imports/usages instead of scanning full directories. Only fall back
  to directory search if the graph has no entry for the target. Never blanket-read
  `src/**` to "understand the project."

- **Rule 2 — Cap build loops.** Do **not** run `npm run build` open-endedly. After
  **two** consecutive failing builds, **stop** and output a precise breakdown:
  the exact error(s), file:line, suspected cause, and the minimal next fix — then
  proceed deliberately. No blind retry loops. Prefer `npx tsc --noEmit` and
  `npm run lint` for fast iteration before a full build.

- **Rule 3 — No unapproved dependencies.** Do **not** `npm install` external
  packages unless (a) explicitly approved by the user, or (b) required for a
  sanctioned foundation: **Zustand** (state) or **shadcn/ui / Radix** (styling &
  primitives). Everything else needs a one-line justification and approval first.
  Prefer the platform (Next.js, React, Tailwind) and existing utils over new deps.

- **Rule 4 — Read narrowly.** Prefer reading **specific file ranges** or using
  localized/graph tools over parsing entire files. Grep for the symbol, read the
  relevant lines, edit surgically. Do not load whole large files (data, generated,
  lockfiles) into context to make a small change.

### Additional guardrails
- **Don't loop on the same failing edit.** After 2 failed attempts at the same
  fix, change approach or ask — do not repeat verbatim.
- **Confirm before destructive/outward actions** (deleting files you didn't
  create, force operations, installs, anything irreversible).
- **Report faithfully.** If build/lint fails, say so with the output. Never claim
  "done" without a passing `npm run build` + clean `npm run lint`.
- **Stay in scope.** Don't refactor unrelated files while doing a focused task.

---

## 6. DESIGN SYSTEM INTEGRATION (single source of visual truth)

The brand + UI system is fully specified in **`design-system/`**. Do not make
independent visual decisions — consume the spec.

| Need | Read |
|---|---|
| Tokens (color/type/space/motion/z) | `design-system/tokens/cakesy.tokens.css` |
| Tailwind mapping | `design-system/tokens/tailwind.config.ts` |
| Color/type/layout rules | `design-system/01-foundations.md` |
| Motion recipes | `design-system/02-motion.md` |
| Component specs | `design-system/03-components.md` |
| Photography/illustration | `design-system/04-photography-illustration.md` |
| Page section blueprints | `design-system/05-page-blueprints.md` |
| A11y / performance / SEO | `design-system/06-accessibility-performance-seo.md` |

**Non-negotiable UI rules (summarized):**
- **Tokens only.** Never hard-code a hex, px, ms, easing, or z-index. If a token
  is missing, add a token — never a magic number.
- **Color roles:** **Ink Navy `--color-primary` is the primary ACTION color**
  (buttons, links). **Gold `--color-accent` is decoration/hairline only** — gold
  fails AA as text, so never use it for body text or as a text-button fill.
- **Type:** Fraunces (display) + Hanken Grotesk (sans); script is a rare accent
  only. Body measure ≤ 68ch, body 18px / line-height 1.7.
- **Whitespace + photography lead;** decoration recedes (botanical watermark ≤ 0.08 opacity).
- **Motion:** functional reveals only; honor `prefers-reduced-motion` globally.
- **Definition of Done (every UI):** tokens-only · keyboard operable · visible
  focus · WCAG 2.2 AA contrast · ≥44px touch targets · reduced-motion honored ·
  responsive at all breakpoints · matches its blueprint · `build` + `lint` pass.

> **Config note:** when scaffolding, the Tailwind `content` globs in
> `tailwind.config.ts` must be prefixed with `src/` (e.g. `./src/app/**/*.{ts,tsx}`,
> `./src/components/**/*.{ts,tsx}`) to match this repo's `src/` structure. Also
> wire fonts via `next/font` (Fraunces + Hanken variable) as documented in
> `01-foundations.md`.

---

## 7. FILE MAP (orientation)

```
cakesy/
  CLAUDE.md                 # ← this harness (read first)
  assets/                   # source brand imagery (menus, logo, invite, coupon)
  design-system/            # the Design System Spec (tokens + 6 chapters)
  src/                      # application code (see §4.1)
  package.json              # scripts in §3; no unapproved deps (Rule 3)
```

---

## 8. WHEN IN DOUBT
1. Check the **CodeGraph MCP** (Rule 1) and the **design-system/** spec (§6).
2. Read narrowly (Rule 4). 3. Make the smallest correct change.
4. Verify with `tsc --noEmit` → `lint` → `build` (respect Rule 2's cap).
5. If blocked or a rule conflicts with the task, **stop and ask** — do not loop.
