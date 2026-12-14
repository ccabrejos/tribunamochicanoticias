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
        // pero ahora es el rojo ladrillo mochica de la nueva identidad.
        burgundy: {
          DEFAULT: '#A6321C',
          dark: '#7F2414',
          soft: '#F8ECE8',
        },
        gold: {
          DEFAULT: '#A6321C',
          soft: '#F8ECE8',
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
