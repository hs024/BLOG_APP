/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0d0d0f",
        accentOrange: "#ff7b00",
        accentBlue: "#1e90ff",
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
