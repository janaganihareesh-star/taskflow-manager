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
          DEFAULT: '#1F4E79',
          dark: '#163a5a',
          light: '#2d6ea9',
        },
        navy: {
          900: '#0f273d',
          800: '#1F4E79',
          700: '#2d6ea9',
        }
      },
    },
  },
  plugins: [],
}
