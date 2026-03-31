/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4c8c4a',
          DEFAULT: '#1B5E20',
          dark: '#003300'
        },
        secondary: {
          light: '#9c786c',
          DEFAULT: '#6D4C41'
        },
        accent: {
          DEFAULT: '#00E676',
          glow: 'rgba(0, 230, 118, 0.4)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 8px 32px rgba(27, 94, 32, 0.05)',
        'hover': '0 12px 48px rgba(27, 94, 32, 0.12)',
        'glow': '0 0 20px rgba(0, 230, 118, 0.3)'
      }
    },
  },
  plugins: [],
}
