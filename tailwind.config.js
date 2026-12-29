/** Same theme the site used when Tailwind was loaded from the CDN. */
export default {
  content: {
    relative: true,
    files: ['./index.html', './index.tsx', './App.tsx', './components/**/*.tsx', './data/**/*.ts'],
  },
  theme: {
    extend: {
      colors: { brand: { red: '#E31837', grey: '#1A1A1A', light: '#F9F9F9' } },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
};
