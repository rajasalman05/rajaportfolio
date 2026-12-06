/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        harbour: "#0A1F44",
        deep: "#061431",
        marigold: "#FFB703",
        chili: "#E63946",
        chalk: "#EAF0FF",
        mist: "#9FB3D9",
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        urdu: ['"Noto Nastaliq Urdu"', "serif"],
      },
    },
  },
  plugins: [],
};
