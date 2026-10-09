/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '380px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
      colors: {
        masjid: {
          green: '#064e3b',
          'green-light': '#065f46',
          'green-dark': '#043628',
          'green-deep': '#022c22',
          gold: '#c59b27',
          'gold-light': '#d4af37',
          'gold-dark': '#9b7617',
          'gold-subtle': '#fef7e6',
          cream: '#fdfbf7',
          'cream-card': '#f9f6ef',
          'cream-dark': '#f0ebe1',
          dark: '#0f172a',
          muted: '#475569',
        }
      },
      fontFamily: {
        tamil: ['"Mukta Malar"', 'system-ui', '-apple-system', 'sans-serif'],
        english: ['"Roboto Condensed"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Noto Naskh Arabic"', 'Amiri', 'serif'],
        kavivanar: ['"Kavivanar"', 'cursive'], // Registered only; unused in UI
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(6, 78, 59, 0.08)',
        'elevated': '0 10px 30px -4px rgba(6, 78, 59, 0.12)',
        'gold-glow': '0 0 25px rgba(197, 155, 39, 0.25)',
      }
    },
  },
  plugins: [],
};
