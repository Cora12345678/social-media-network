/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          DEFAULT: '#8B5CF6', // Violet 500
          dark: '#7C3AED',
        },
        'surface': {
          DEFAULT: 'rgba(255, 255, 255, 0.7)',
          dark: 'rgba(255, 255, 255, 0.5)',
          light: 'rgba(255, 255, 255, 1)',
        },
        'aesthetic': {
          'purple': '#F3E8FF',
          'creme': '#FEF9C3', // Slightly more creme/yellow
        }
      }
    },
  },
  plugins: [],
}
