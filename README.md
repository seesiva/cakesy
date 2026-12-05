# Cakesy — Artisan Patisserie

Website for **Cakesy**, a premium artisan bakery / cloud kitchen in Coimbatore,
Tamil Nadu (est. 2019). Built to feel like a boutique European patisserie —
photography-first, editorial, and calm — never a food-delivery catalogue.

> **Status:** core site built and verified (Home, Menu, product pages, custom
> cake builder, cart, About, Contact, FAQ, policies, 404). Product photography
> and real pricing are the main remaining content tasks.

## Repository

| Path | Contents |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Agent harness & engineering contract — **read first** |
| [`design-system/`](design-system/) | Full Design System Specification (tokens + 6 chapters) |
| [`src/`](src/) | Next.js App Router application (routes, components, data, store) |

### App structure
- `src/app/` — routes (Home, `menu`, `menu/[id]`, `custom`, `corporate-gifting`, `about`, `contact`, `faq`, `policies`, `thank-you`, 404) + `sitemap.ts`, `robots.ts`, and Open Graph images.
- `src/components/` — `ui/` primitives + `sections/` page sections + `seo/`.
- `src/data/` — `menu.ts` (catalogue), `add-ons.ts`, `corporate-gifting.ts`, `faq.ts`. `src/store/cart.ts` — persisted Zustand cart.
- `src/config/site.ts` — canonical business, contact, and opening-hours details.
- `src/styles/cakesy.tokens.css` — compiled design tokens consumed by the app.

The design system is the single source of visual truth. Start at
[`design-system/README.md`](design-system/README.md).

## Tech stack

Next.js 14+ (App Router) · React Server Components · TypeScript (strict) ·
Tailwind CSS · shadcn/ui · Zustand · Framer Motion · Vercel.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # lint + type-aware checks
```

### Online checkout

The Razorpay checkout is enabled only after configuring `RAZORPAY_KEY_ID` and
`RAZORPAY_KEY_SECRET` as server environment variables (for example, in Vercel
Project Settings). Never expose the secret with a `NEXT_PUBLIC_` prefix. Until
configured, customers can continue to order through WhatsApp. See `.env.example`
for the required variable names.

## Conventions

- **Tokens only** — no hard-coded hex/px/ms; consume the design-system tokens.
- **Ink Navy = primary action color; Gold = accent only** (gold fails AA as text).
- Data lives in `src/data/`; UI components stay atomic and isolated.
- See [`CLAUDE.md`](CLAUDE.md) for the full architecture and guardrails.

---

© Cakesy. Brand assets are proprietary and kept out of this repository.
