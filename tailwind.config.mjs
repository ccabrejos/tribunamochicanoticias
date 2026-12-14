/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#161412',
        'ink-soft': '#2A2622',
        muted: '#3A3631',
        subtle: '#57524B',
        line: '#D9D4CA',
        surface: '#F4F1EA',
        paper: '#F7F5F0',
        // Se mantiene el nombre "burgundy" para no romper las clases existentes,
        // pero ahora es el granate oscuro de la nueva identidad.
        burgundy: {
          DEFAULT: '#6E1E26',
          dark: '#4F141A',
          soft: '#F5E9EA',
        },
        gold: {
          DEFAULT: '#6E1E26',
          soft: '#F5E9EA',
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
