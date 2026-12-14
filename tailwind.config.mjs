/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#1A1918',
        'ink-soft': '#2B2927',
        muted: '#4A4641',
        subtle: '#6E6A63',
        line: '#E6E2DA',
        surface: '#F3F0EA',
        paper: '#FAF9F6',
        // Granate editorial refinado (se mantiene el nombre "burgundy" por compatibilidad)
        burgundy: {
          DEFAULT: '#8C1D2C',
          dark: '#6D1522',
          soft: '#FBF2F3',
        },
        navy: {
          DEFAULT: '#1F3A5F',
          dark: '#162B47',
        },
        gold: {
          DEFAULT: '#8C1D2C',
          soft: '#FBF2F3',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Libre Franklin"', 'Arial', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        cabecera: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
