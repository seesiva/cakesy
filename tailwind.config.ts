/* ============================================================================
   CAKESY — Tailwind CSS configuration
   Mirrors cakesy.tokens.css so utilities and CSS variables stay in lockstep.
   Colors reference the CSS custom properties (single source of truth) so
   theme switching (light/dark) works automatically via `data-theme`.
   ============================================================================ */
import type { Config } from "tailwindcss";

/** Wrap a CSS var so opacity modifiers (bg-primary/40) still work. */
const v = (name: string) => `rgb(from var(${name}) r g b / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{md,mdx}",
  ],
  theme: {
    // Hard container so editorial layouts never sprawl.
    container: { center: true, padding: "var(--gutter)", screens: { "2xl": "1200px" } },
    screens: {
      sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px",
    },
    extend: {
      colors: {
        bg:            v("--color-bg"),
        "bg-warm":     v("--color-bg-warm"),
        surface:       v("--color-surface"),
        "surface-raised": v("--color-surface-raised"),
        "surface-inverse": v("--color-surface-inverse"),
        text:          v("--color-text"),
        "text-secondary": v("--color-text-secondary"),
        "text-muted":  v("--color-text-muted"),
        primary: {
          DEFAULT: v("--color-primary"),
          hover:   v("--color-primary-hover"),
          active:  v("--color-primary-active"),
          fg:      v("--color-on-primary"),
        },
        accent: {
          DEFAULT: v("--color-accent"),
          strong:  v("--color-accent-strong"),
          text:    v("--color-accent-text"),
        },
        secondary: v("--color-secondary"),
        border:    v("--color-border"),
        hairline:  v("--color-hairline"),
        success:   v("--color-success"),
        danger:    v("--color-danger"),
        info:      v("--color-info"),
        whatsapp:  { DEFAULT: v("--color-whatsapp"), hover: v("--color-whatsapp-hover") },
        // Raw ramps for illustration/photography treatments:
        gold:  { 50:"#FBF5EA",100:"#F3E6CC",200:"#E8CF9F",300:"#D9B571",400:"#C9A15E",500:"#B7893F",600:"#9A6E2E",700:"#7C5722",800:"#5E411A",900:"#3F2C12" },
        blue:  { 50:"#EEF2F6",100:"#D6E0EA",200:"#AFC2D4",300:"#86A1BC",400:"#5E7C9B",500:"#456185",600:"#33496A",700:"#2A3F63",800:"#1E2E49",900:"#142034" },
        cream: { 50:"#FDFBF7",100:"#FBF7F0",200:"#F7EFDC",300:"#EFE7D6",400:"#E4D8BF" },
        ink:   { 300:"#9B8F80",500:"#6B5F52",700:"#4A4038",900:"#241F1B" },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans:    ["var(--font-sans)"],
        script:  ["var(--font-script)"],
        mono:    ["var(--font-mono)"],
      },
      fontSize: {
        "2xs":  ["var(--text-2xs)",  { lineHeight: "1.4" }],
        xs:     ["var(--text-xs)",   { lineHeight: "1.4" }],
        sm:     ["var(--text-sm)",   { lineHeight: "1.5" }],
        base:   ["var(--text-base)", { lineHeight: "1.5" }],
        body:   ["var(--text-body)", { lineHeight: "1.7" }],
        lg:     ["var(--text-lg)",   { lineHeight: "1.5" }],
        xl:     ["var(--text-xl)",   { lineHeight: "1.3" }],
        "2xl":  ["var(--text-2xl)",  { lineHeight: "1.2" }],
        "3xl":  ["var(--text-3xl)",  { lineHeight: "1.15" }],
        "4xl":  ["var(--text-4xl)",  { lineHeight: "1.08" }],
        hero:   ["var(--text-hero)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        tighter: "-0.02em", tight: "-0.01em", normal: "0",
        wide: "0.04em", wider: "0.14em", widest: "0.24em",
      },
      lineHeight: { none:"1", tight:"1.1", snug:"1.25", normal:"1.5", relaxed:"1.7" },
      spacing: {
        // 4px base extensions beyond Tailwind defaults
        18:"4.5rem", 22:"5.5rem", 30:"7.5rem", 34:"8.5rem", 128:"32rem",
        section:"var(--section-y)", "section-tight":"var(--section-y-tight)", "section-grand":"var(--section-y-grand)",
        gutter:"var(--gutter)",
      },
      maxWidth: {
        prose:"var(--container-prose)", narrow:"var(--container-narrow)",
        content:"var(--container)", wide:"var(--container-wide)", measure:"68ch",
      },
      borderRadius: {
        xs:"var(--radius-xs)", sm:"var(--radius-sm)", md:"var(--radius-md)",
        lg:"var(--radius-lg)", xl:"var(--radius-xl)", "2xl":"var(--radius-2xl)",
        pill:"var(--radius-pill)", image:"var(--radius-image)",
      },
      boxShadow: {
        xs:"var(--shadow-xs)", sm:"var(--shadow-sm)", md:"var(--shadow-md)",
        lg:"var(--shadow-lg)", xl:"var(--shadow-xl)", lift:"var(--shadow-lift)",
        focus:"var(--shadow-focus)",
      },
      zIndex: {
        sticky:"100", drawer:"200", float:"300", modal:"400", popover:"500", toast:"600",
      },
      transitionTimingFunction: {
        standard:"var(--ease-standard)", entrance:"var(--ease-entrance)",
        exit:"var(--ease-exit)", luxe:"var(--ease-luxe)", spring:"var(--ease-spring)",
      },
      transitionDuration: {
        fast:"120ms", base:"200ms", slow:"320ms", slower:"480ms", cinematic:"720ms",
      },
      backdropBlur: { sm:"4px", md:"12px", lg:"24px" },
      keyframes: {
        "reveal-up": { from:{opacity:"0",transform:"translateY(var(--reveal-y))"}, to:{opacity:"1",transform:"none"} },
        "fade-in":   { from:{opacity:"0"}, to:{opacity:"1"} },
        "shimmer":   { "100%":{ transform:"translateX(100%)" } },
        "draw":      { from:{ strokeDashoffset:"1" }, to:{ strokeDashoffset:"0" } },
      },
      animation: {
        "reveal-up":"reveal-up var(--dur-slower) var(--ease-entrance) both",
        "fade-in":"fade-in var(--dur-slow) var(--ease-standard) both",
        shimmer:"shimmer 1.4s var(--ease-standard) infinite",
      },
    },
  },
  plugins: [
    // Enable when the Craft Journal / long-form prose ships:
    //   npm i -D @tailwindcss/typography  →  require("@tailwindcss/typography"),
    // Custom `.hairline-frame` / balance utilities live in globals.css for now.
  ],
};
export default config;
