import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#151412',
        charcoal: '#1F1D1A',
        linen: '#F6F3EC',
        sheet: '#FFFFFF',
        stone: '#E2DDD2',
        'ink-dark': '#161412',
        'ink-muted': '#544F47',
        brass: '#B88A44',
        'brass-hover': '#9C7233',
        'brass-deep': '#7A561E',
        'open-green': '#1B7A4A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
