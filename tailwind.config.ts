import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        marble: '#F5F5F5',
        champagne: '#C5B358'
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-geist)', 'sans-serif']
      },
      letterSpacing: {
        judicial: '0.08em'
      },
      backgroundImage: {
        'pillar-overlay': 'linear-gradient(180deg, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.8) 50%, rgba(5,5,5,0.95) 100%)'
      }
    }
  },
  plugins: []
};

export default config;
