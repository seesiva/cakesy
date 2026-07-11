# Cakesy — Artisan Patisserie

Website for **Cakesy**, a premium artisan bakery / cloud kitchen in Coimbatore,
Tamil Nadu (est. 2019). Built to feel like a boutique European patisserie —
photography-first, editorial, and calm — never a food-delivery catalogue.

> **Status:** design & specification phase. Application code (`src/`) is scaffolded
> against the system below.

## Repository

| Path | Contents |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Agent harness & engineering contract — **read first** |
| [`design-system/`](design-system/) | Full Design System Specification (tokens + 6 chapters) |
| `src/` | Next.js App Router application (to be scaffolded) |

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

## Conventions

- **Tokens only** — no hard-coded hex/px/ms; consume the design-system tokens.
- **Ink Navy = primary action color; Gold = accent only** (gold fails AA as text).
- Data lives in `src/data/`; UI components stay atomic and isolated.
- See [`CLAUDE.md`](CLAUDE.md) for the full architecture and guardrails.

---

© Cakesy. Brand assets are proprietary and kept out of this repository.
