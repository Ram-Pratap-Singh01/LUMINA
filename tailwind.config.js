/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#2D2A26',
        'warm-white': '#FFF9F2',
        gold: '#C9A96E',
        'dusty-rose': '#C4A7A7',
        terracotta: '#B8836F',
        'sage-green': '#8B9D83',
        'warm-cream': '#F5EDE0',
        'deep-black': '#1A1A1A',
        'light-taupe': '#E8E0D4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      maxWidth: {
        container: '1680px',
      },
      zIndex: {
        nav: '100',
        loader: '999',
      },
    },
  },
  plugins: [],
}
