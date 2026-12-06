/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0B0617",
        plum: "#150A2E",
        glow: "#F472B6",
        violet: "#8B5CF6",
        lilac: "#C4B5FD",
        chalk: "#F3EEFF",
        mist: "#B8A9DB",
        chili: "#FB7185",
      },
      fontFamily: {
        sans: ['"Sora"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        urdu: ['"Noto Nastaliq Urdu"', "serif"],
      },
    },
  },
  plugins: [],
};
