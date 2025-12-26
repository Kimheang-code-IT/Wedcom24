/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb',
          dark: '#1e40af',
          light: '#3b82f6',
        },
      },
      fontFamily: {
        'battambang': ['"Battambang"', 'system-ui'],
        'moul': ['"Moul"', 'serif'],
        'noto-serif-khmer': ['"Noto Serif Khmer"', 'serif'],
        'noto-sans-sc': ['"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
