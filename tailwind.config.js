/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        purple: {
          500: '#646CFF', // Vite’s signature purple
          600: '#535BF2',
          700: '#4349D9',
        },
      },
    },
  },
  plugins: [],
};
