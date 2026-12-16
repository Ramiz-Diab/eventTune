/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Tahoma', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#16191b', hover: '#33393c' },
        soft: '#5b6367',
        line: '#e3e6e7',
        edge: '#bcc4c7',
        wash: '#f5f6f6',
        ok: { DEFAULT: '#1d5c43', bg: '#e2f1ea' },
        wait: { DEFAULT: '#6d4e0c', bg: '#faf0d6' },
        no: { DEFAULT: '#96322a', bg: '#fbe9e6' },
      },
    },
  },
  plugins: [],
}
