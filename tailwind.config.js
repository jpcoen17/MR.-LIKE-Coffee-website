/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5ECD7',
        'cream-light': '#FAF4E8',
        brown: {
          50: '#FAF4E8',
          100: '#F0DFB8',
          200: '#D4A96A',
          300: '#B8843A',
          400: '#8B5E2A',
          500: '#5C3A1E',
          600: '#3D2510',
          700: '#271608',
          800: '#1A0F05',
          900: '#100903',
        },
        olive: {
          400: '#7A8C5A',
          500: '#5C6B3F',
          600: '#3F4D2A',
          700: '#2A3318',
        },
        gold: '#C9974A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
