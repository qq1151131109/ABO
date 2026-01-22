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
          DEFAULT: '#E91E63', // Pink from reference
          hover: '#D81B60',
          light: '#FCE4EC',
        },
        background: '#FAF9F6', // Off-white
        surface: '#FFFFFF',
        text: {
          main: '#1F2937', // Gray-800
          secondary: '#6B7280', // Gray-500
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'breathe': 'breathe 3s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}