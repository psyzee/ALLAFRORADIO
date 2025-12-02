/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ["Roboto", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          black: "#000000",
          sand: "#FFE6BC",
          linen: "#F7F1EA",
          white: "#FFFFFF"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0,0,0,0.12)",
      }
    }
  },
  plugins: [],
};
