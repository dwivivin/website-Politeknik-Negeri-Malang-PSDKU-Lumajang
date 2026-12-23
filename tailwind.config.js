/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'bebas': ['"Bebas Neue"', 'sans-serif'],
        'biryani': ['Biryani', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'fredoka': ['Fredoka', 'sans-serif'],   
      },
      animation: {
        'loop-scroll': 'loop-scroll 25s linear infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'loop-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
    },
  },
  plugins: [],
};