# 02 · Motion System

Motion is a **first-class design language** at Cakesy. It exists to communicate
craftsmanship — the sense that things are placed, revealed, and handled with
care — never to decorate or entertain.

> **The motion test:** does this movement make the product feel more
> *considered*? If it merely draws attention to itself, delete it.

---

## 1. Principles

1. **Reveal, don't perform.** Content arrives with a calm settle, not a bounce.
2. **One focal motion per viewport.** Never two competing animations on screen.
3. **Physical, not cartoonish.** Gentle easing, short travel (≤ 24px), soft fades.
4. **Fast in, graceful out.** Entrances 200–480ms; the eye forgives slow reveals, not slow responses. Interactive feedback ≤ 200ms.
5. **Motion is optional.** Everything must be fully usable — and beautiful — with motion off.

---

## 2. Motion tokens

### Duration
| Token | ms | Use |
|---|---|---|
| `--dur-fast` | 120 | Hover color, icon nudge, press |
| `--dur-base` | 200 | Default control transitions |
| `--dur-slow` | 320 | Drawers, dropdowns, small reveals |
| `--dur-slower` | 480 | Scroll section reveals |
| `--dur-cinematic` | 720 | Hero, gallery, page transitions |
| `--dur-curtain` | 1000 | Brand loading curtain (first load only) |

### Easing
| Token | Curve | Use |
|---|---|---|
| `--ease-standard` | `.4,0,.2,1` | General UI |
| `--ease-entrance` | `.16,1,.3,1` (expo-out) | **Elegant reveals** — the signature |
| `--ease-exit` | `.7,0,.84,0` | Exits, dismissals |
| `--ease-luxe` | `.65,0,.35,1` | Cinematic in-out (hero, page) |
| `--ease-spring` | `.34,1.56,.64,1` | Gentle overshoot — chips, toasts, add-to-cart only |

### Distance
`--reveal-y` 24px (scroll reveal travel) · `--lift-2` -6px (card hover) ·
`--lift-1` -2px (press release).

---

## 3. Motion catalogue (per interaction)

| Interaction | Spec |
|---|---|
| **Entrance (mount)** | opacity 0→1 + `translateY(24px→0)`, `--dur-slower`, `--ease-entrance` |
| **Exit (unmount)** | opacity 1→0 + `translateY(0→8px)`, `--dur-slow`, `--ease-exit` |
| **Scroll reveal** | On enter viewport (once), reveal-up; stagger children 60–80ms |
| **Hover — button** | bg/opacity shift `--dur-fast`; optional gold underline wipe |
| **Hover — product card** | `translateY(-6px)` + `--shadow-lift` + image `scale(1.03)`, `--dur-slow` `--ease-entrance` |
| **Press** | `scale(0.98)` in `--dur-fast`, release to `--lift-1` |
| **Reveal (accordion/FAQ)** | height auto + opacity, `--dur-slow` `--ease-standard`; chevron rotates 180° |
| **Gallery / lightbox** | shared-element zoom from thumb to full, `--dur-cinematic` `--ease-luxe`, backdrop fades to `--scrim` |
| **Sticky nav** | On scroll > 64px: shrink height 88→64px, add `backdrop-blur(24px)` + hairline bottom, `--dur-base` |
| **Page transition** | exit fade+rise 8px (`--dur-slow`), enter reveal-up (`--dur-cinematic`); shared hero image morphs where present |
| **Image loading** | blur-up: LQIP `blur(20px)` → sharp over `--dur-slow`; no layout shift (reserved aspect box) |
| **Skeleton shimmer** | gold-tinted sheen sweep, 1.4s loop, `--ease-standard`; disabled under reduced-motion |
| **Add to cart** | button spring pulse (`--ease-spring`) + count badge count-up; item flies to cart icon (`--dur-cinematic`) — *skip the fly under reduced-motion* |
| **Illustration "draw-on"** | engraving SVG strokes draw via `stroke-dashoffset` 1→0 over `--dur-cinematic`, once, on first reveal |
| **Toast** | slide+fade from bottom, `--ease-spring`, auto-dismiss 5s, pause on hover/focus |

---

## 4. The signature moments (brand-defining motion)

These three are the "craftsmanship" set pieces. Implement them exactly.

1. **The Curtain (first load only).** Full-screen cream ground; the **whisk
   monogram** draws on (stroke), then the wordmark fades up; curtain lifts
   upward revealing the hero (`--dur-curtain`, `--ease-luxe`). Shows **once per
   session** (sessionStorage flag). Skipped entirely under reduced-motion (static logo → instant reveal).
2. **Editorial reveal.** As each editorial split enters the viewport, the image
   reveals with a subtle `clip-path` wipe (inset 8%→0) while the text staggers
   up. Communicates "curated placement."
3. **Engraving draw-on.** The brand's ink illustrations draw themselves in on
   first scroll into view — a direct nod to hand-craftsmanship. Once only.

---

## 5. Reduced motion (mandatory)

Global collapse is already in the token file:
```css
@media (prefers-reduced-motion: reduce){
  :root{ --dur-*: 1ms; --reveal-y:0; --lift-1:0; --lift-2:0; }
}
```
Additionally, in JS/Framer:
- Detect `useReducedMotion()`; **disable**: the curtain, fly-to-cart, shimmer, parallax, shared-element zoom, auto-advancing carousels.
- **Replace** reveals with instant opacity (no translate).
- Content, focus, and state changes remain fully functional and visible.

---

## 6. Framer Motion recipes

```tsx
// tokens → JS (keep in sync with CSS)
export const dur = { fast:.12, base:.2, slow:.32, slower:.48, cinematic:.72 };
export const ease = {
  standard:[.4,0,.2,1], entrance:[.16,1,.3,1],
  exit:[.7,0,.84,0], luxe:[.65,0,.35,1],
} as const;

// Scroll reveal (respects reduced motion)
export const reveal = {
  hidden:{ opacity:0, y:24 },
  show:  { opacity:1, y:0, transition:{ duration:dur.slower, ease:ease.entrance } },
};
// Stagger container
export const stagger = {
  show:{ transition:{ staggerChildren:.07, delayChildren:.05 } },
};
```
```tsx
function Reveal({ children }:{children:React.ReactNode}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reveal} initial="hidden"
      whileInView="show" viewport={{ once:true, margin:"-10% 0px" }}
      transition={reduce ? { duration:0 } : undefined}
    >{children}</motion.div>
  );
}
```

**Rules for engineers**
- Always `viewport={{ once:true }}` for scroll reveals (no re-trigger jank).
- Never animate `width`/`height`/`top`/`left` (layout thrash) — use `transform`/`opacity`/`clip-path`.
- Wrap page transitions in `<AnimatePresence mode="wait">`.
- Guard every non-essential animation behind `useReducedMotion()`.
- Prefer CSS transitions for hover/press (cheaper); reserve Framer for orchestration/reveal/shared-element.

---

## 7. Accessibility & performance notes
- Motion never conveys information alone (pair with state/text).
- No animation loops longer than 5s that can't be paused (WCAG 2.2.2).
- Nothing flashes > 3×/sec (WCAG 2.3.1).
- Keep animated elements off the critical rendering path; `will-change` only during animation, then remove.
- Target 60fps; test on a mid-tier Android (the local market's common device).

### Changelog
- **1.0** — Motion language, tokens, and the three signature moments defined.
