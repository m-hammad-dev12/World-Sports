/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand tokens resolve from the :root variables in src/index.css,
        // in rgb-triplet + <alpha-value> form, so /opacity modifiers such
        // as bg-brand-red/5, ring-brand-red/30, text-brand-red/25 and
        // border-brand-red/40 keep working.
        // Light theme: primary blue #1675D1, hover/dark blue #0B4F91,
        // red #E52E26 is the secondary accent; text #102A43 / #64748B /
        // #94A3B8; section background #F4F8FC; border #E2E8F0. Token
        // NAMES are unchanged from the previous phase, so components
        // need no renames — except `brand`, renamed to `scrim` (M6).
        // See src/index.css :root — the user's hex variables are the
        // source of truth. No hardcoded hex lives in this config.
        //
        // scrim — #071D38 — IMAGE SCRIM ONLY (hero overlay over
        // photo/video), never a theme surface, button, card or text
        // colour. The single navy value left in the system.
        scrim: "rgb(var(--color-scrim) / <alpha-value>)",
        "brand-red": "rgb(var(--color-secondary) / <alpha-value>)", // red accent #E52E26
        primary: "rgb(var(--color-primary) / <alpha-value>)", // blue #1675D1
        "primary-hover": "rgb(var(--color-primary-dark) / <alpha-value>)", // #0B4F91
        "primary-dark": "rgb(var(--color-primary-dark) / <alpha-value>)", // #0B4F91 — dark-blue button token (used by .btn-dark, .btn-outline-dark, .btn-primary-inverse in src/index.css)
        heading: "rgb(var(--color-text-primary) / <alpha-value>)", // #102A43
        bodytext: "rgb(var(--color-text-secondary) / <alpha-value>)", // #64748B
        muted: "rgb(var(--color-text-muted) / <alpha-value>)", // #94A3B8 — muted text (M12; replaces text-slate-500)
        success: "rgb(var(--color-success) / <alpha-value>)", // #22A653 — success states (m7; Contact/Teamwear success panels)
        borderline: "rgb(var(--color-border) / <alpha-value>)", // #E2E8F0
        "brand-mist": "rgb(var(--color-bg-section) / <alpha-value>)", // #F4F8FC
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      // Radius rule (M11): 14px on all cards via the --radius token.
      // rounded-sm (8px) is the deliberate button radius. rounded-lg
      // (22px) was deleted — it was unused and nothing uses a 22px
      // radius under the 14px card rule.
      borderRadius: {
        sm: "8px",
        md: "var(--radius)",
      },
      // Shadow rule (M11): the token shadows, wired to the :root
      // variables — shadow-sm is the resting token shadow, shadow-lg
      // the hover token shadow. Both are kept even though no file used
      // shadow-sm at audit time: they are the token-shadow utilities
      // the other workers' M11 fixes (ProductCard, CategoryCard,
      // FeaturedCollections, QuoteCart) are to use instead of ad-hoc
      // shadow-xl / shadow-black/*.
      boxShadow: {
        sm: "var(--shadow)",
        lg: "var(--shadow-hover)",
      },
    },
  },
  plugins: [],
};
