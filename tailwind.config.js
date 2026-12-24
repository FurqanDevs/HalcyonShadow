/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './about/index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        abyss: '#0B101B',
        shadow: '#141B26',
        horizon: '#1A2332',
        echo: '#3B4D6B',
        mist: '#7DD3FC',
        gate: '#FCD34D',
        alabaster: '#F8FAFC',
        'ink-secondary': '#CBD5E1',
        'ink-muted': '#94A3B8',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
