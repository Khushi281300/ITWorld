/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#001F3F',
        'primary-dark': '#00152b',
        'secondary': '#0074D9',
        'secondary-dark': '#005bb5',
        'secondary-light': '#41a4ff',
        'accent': '#F4F4F4',
        'accent-muted': '#F9F9F9',
      },
      fontFamily: {
        sans: ['Poppins', 'Montserrat', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

