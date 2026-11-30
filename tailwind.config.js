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
        // red #E52E26 is the secondary accent; text #102A43 / #64748B;
        // section background #F4F8FC; border #E2E8F0. Token NAMES are
        // unchanged from the previous phase, so components need no
        // renames. See src/index.css :root — the user's hex variables
        // are the source of truth.
        brand: "rgb(7 29 56 / <alpha-value>)", // navy #071D38 — hero overlay / image scrim ONLY — not a theme surface
        "brand-red": "rgb(var(--color-secondary) / <alpha-value>)", // red accent #E52E26
        primary: "rgb(var(--color-primary) / <alpha-value>)", // blue #1675D1
        "primary-hover": "rgb(var(--color-primary-dark) / <alpha-value>)", // #0B4F91
        "primary-dark": "rgb(var(--color-primary-dark) / <alpha-value>)", // #0B4F91 — dark-blue button token (used by .btn-dark, .btn-outline-dark, .btn-primary-inverse in src/index.css)
        "brand-blue": "rgb(var(--color-primary) / <alpha-value>)", // alias of primary
        navy: "rgb(8 43 85 / <alpha-value>)", // #082B55 — gradient contexts only
        heading: "rgb(var(--color-text-primary) / <alpha-value>)", // #102A43
        bodytext: "rgb(var(--color-text-secondary) / <alpha-value>)", // #64748B
        borderline: "rgb(var(--color-border) / <alpha-value>)", // #E2E8F0
        "accent-green": "rgb(var(--color-success) / <alpha-value>)", // #22A653
        "accent-yellow": "rgb(var(--color-accent) / <alpha-value>)", // #F5B51B
        "brand-mist": "rgb(var(--color-bg-section) / <alpha-value>)", // #F4F8FC
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "14px",
        lg: "22px",
      },
      boxShadow: {
        sm: "0 5px 20px rgba(15, 50, 85, 0.08)",
        lg: "0 12px 30px rgba(15, 50, 85, 0.14)",
      },
    },
  },
  plugins: [],
};
