/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        transcity: ["Transcity"],
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter'],
        satoshi: ['Satoshi'],
        crimson: ['"Crimson Pro"', 'serif'],
        sans: ['sans-serif'],
        times: ['"Times New Roman"', 'serif'],
        pacifico: ['"Pacifico"', "cursive"],
        vibes: ['"Great Vibes"', "cursive"],
        hero: ['"Instrument Serif"'],
        merriweather: ['"Merriweather"', 'serif'],
        lora: ['"Lora"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        libre: ['"Libre Baskerville"', 'serif'],
      },
    },
  },
  plugins: [],
};
