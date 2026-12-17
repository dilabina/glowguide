/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glow: {
          pink: '#F8DCE8',
          cream: '#F5EBDD',
          brown: '#75545D',
          'brown-dark': '#5C3F47',
          'brown-light': '#8E6B75',
          dusty: '#D99AAF',
          'dusty-dark': '#C57E95',
          soft: '#FDF7F9',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-soft': '0 10px 30px -5px rgba(217, 154, 175, 0.15)',
        'glow-card': '0 8px 24px -4px rgba(117, 84, 93, 0.08)',
      }
    },
  },
  plugins: [],
}
