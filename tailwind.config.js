/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        lazydog: ['LazyDog', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}