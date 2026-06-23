import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 80px rgba(59,130,246,0.16)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(59,130,246,0.18), transparent 40%), linear-gradient(135deg, rgba(59,130,246,0.1), rgba(124,58,237,0.15))',
      },
    },
  },
  plugins: [],
};

export default config;
