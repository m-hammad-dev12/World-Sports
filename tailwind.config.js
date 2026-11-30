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
        // Primary is now blue #1675D1; red #E52E26 is the secondary accent;
        // navy #071D38 / #082B55 are the dark surfaces. See src/index.css
        // :root — the user's hex variables are the source of truth.
        brand: "rgb(var(--color-navy) / <alpha-value>)", // navy #071D38 — dark surfaces
        "brand-red": "rgb(var(--color-secondary) / <alpha-value>)", // red accent #E52E26
        primary: "rgb(var(--color-primary) / <alpha-value>)", // blue #1675D1
        "primary-hover": "rgb(var(--color-hover) / <alpha-value>)", // #0D5EAD
        "brand-blue": "rgb(var(--color-primary) / <alpha-value>)", // alias of primary
        navy: "rgb(var(--color-dark) / <alpha-value>)", // #082B55
        heading: "rgb(var(--color-heading) / <alpha-value>)", // #102A43
        bodytext: "rgb(var(--color-text) / <alpha-value>)", // #475569
        borderline: "rgb(var(--color-border) / <alpha-value>)", // #DCE5EF
        "accent-green": "rgb(var(--color-accent-green) / <alpha-value>)", // #22A653
        "accent-yellow": "rgb(var(--color-accent-yellow) / <alpha-value>)", // #F5B51B
        "brand-mist": "rgb(var(--color-bg-light) / <alpha-value>)", // #F4F8FC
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
        sm: "0 2px 8px rgba(8, 43, 85, 0.08)",
        lg: "0 10px 30px rgba(8, 43, 85, 0.15)",
      },
    },
  },
  plugins: [],
};
