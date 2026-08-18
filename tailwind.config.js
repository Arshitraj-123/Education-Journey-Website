/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-ink': '#172026',
        'warm-ivory': '#F6F2EA',
        'paper': '#EAE4D8',
        'muted-green': '#52665A',
        'forest': '#293C34',
        'terracotta': '#B66A4A',
        'soft-gold': '#C9A86A',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
