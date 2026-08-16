/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    fontFamily: {
      'sans': ['Fredoka', 'sans-serif'],
    },
    extend: {
      backgroundImage:{
        "home": "url('/assets/banner_branco_estrelas.png')",
      }
    },
  },
  plugins: [],
}

