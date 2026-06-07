/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0a',
        carbon: '#141414',
        steel: '#1e1e1e',
        gold: '#c9a84c',
        'gold-light': '#e2c47a',
        'gold-dark': '#9d7d2e',
        pearl: '#e8e8e8',
        smoke: '#6b6b6b',
        silver: '#a8a8a8',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        marquee: 'marquee 20s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

