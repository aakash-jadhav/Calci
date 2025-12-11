/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'calc-orange': '#FF9500',
        'calc-orange-dark': '#CC7A00',
        'calc-dark': '#1C1C1E',
        'calc-dark-button': '#2D2D30',
        'calc-light': '#F2F2F7',
        'calc-light-button': '#E5E5EA',
        'silver': {
          100: '#E8E8E8',
          200: '#D3D3D3',
          300: '#C0C0C0',
        },
      },
    },
  },
  plugins: [],
}

