import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/**/*.{css,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-light': '#ecf0f3',
        'bg-dark': '#120f12',
        'brand-main': 'var(--text-primary)',
        'brand-muted': 'var(--text-secondary)',
        'brand-accent': '#ffae00',
        'brand-dark': '#120f12',
        'brand-gray': '#232323',
      },
      fontFamily: {
        barlow: ['Barlow', 'sans-serif'],
      },
      borderRadius: {
        card: '30px',
        btn: '30px',
      },
      boxShadow: {
        card: 'rgba(109, 117, 143, 0.05) 0px 0px 9px 0px',
      },
      maxWidth: {
        container: '1320px',
        nav: '1296px',
      },
    },
  },
  plugins: [],
};

export default config;
