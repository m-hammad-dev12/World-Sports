/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#111111",
          black: "#111111",
          white: "#FFFFFF",
          red: "#B51224",
        },
        "brand-red": "#B51224",
        "brand-red-dark": "#93101f",
        "brand-mist": "#F5F5F5",
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
