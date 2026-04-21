/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ochre': '#D2691E',
        'terracotta': '#E2725B',
        'teal': '#008B8B',
        'stone': '#F5F5DC',
      },
    },
  },
  plugins: [],
}
