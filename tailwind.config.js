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
        // border-brand-red/40 keep working. Token NAMES are unchanged.
        // brand-blue is new: the logo-sampled secondary blue
        // (var(--color-secondary), #4085EF), sparing use only (link hovers,
        // badges) — no component was repainted blue.
        // --color-primary is the single source for the primary red:
        // --color-brand-red aliases it in :root, so changing
        // --color-primary re-themes every brand-red utility site-wide.
        brand: {
          DEFAULT: "rgb(var(--color-brand) / <alpha-value>)",
          black: "rgb(var(--color-brand) / <alpha-value>)",
          white: "rgb(var(--color-brand-white) / <alpha-value>)",
          red: "rgb(var(--color-brand-red) / <alpha-value>)",
        },
        "brand-red": "rgb(var(--color-brand-red) / <alpha-value>)",
        "brand-red-dark": "rgb(var(--color-brand-red-dark) / <alpha-value>)",
        "brand-mist": "rgb(var(--color-brand-mist) / <alpha-value>)",
        "brand-blue": "rgb(var(--color-secondary) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
