/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        accent: "#7c3aed",
      },
      fontFamily: {
        sans: ["Inter", "system-ui"],
      }
    },
  },
  plugins: [],
}
