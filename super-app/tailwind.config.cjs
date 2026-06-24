/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     fontFamily: {
  'single-day': ["'Single Day'", 'cursive'],
  caveat: ['Caveat', 'cursive'],
  sans: ['Inter', 'sans-serif'],
},
    },
  },
  plugins: [],
}