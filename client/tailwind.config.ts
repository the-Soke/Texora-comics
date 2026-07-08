import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          bg: 'rgb(var(--color-bg) / <alpha-value>)',
          panel: 'rgb(var(--color-panel) / <alpha-value>)',
          raised: 'rgb(var(--color-raised) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)'
        },
        brand: {
          DEFAULT: '#E05626',
          hover: '#EB6B3E',
          dark: '#B8451D'
        }
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Sora', 'sans-serif']
      },
      boxShadow: {
        glow: '0 16px 50px rgba(224, 86, 38, 0.18)'
      }
    }
  },
  plugins: []
} satisfies Config;
