/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#ffd042',
        fire: '#ff8330',
        mint: '#68ffe6',
        base: '#090720',
        line: 'rgba(221,222,255,0.23)',
      },
      fontFamily: {
        cond: ['Cond', 'Impact', 'sans-serif'],
        race: ['italic 800 1rem/1', 'Race', 'Impact', 'sans-serif'],
        grotesk: ['Grotesk', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
