/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js", "./**/*.html"],
  theme: {
    extend: {
      fontFamily: {
        merriweather: ["Merriweather", "serif"],
      },
      colors: {
        primary: "#1fb6ff",
      },
    },
  },
  plugins: [],
};
