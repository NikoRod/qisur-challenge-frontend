/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#F3F2FF',
          100: '#E9E6FF',
          200: '#D4CBFF',
          300: '#B9A8FF',
          400: '#8F78FF',
          500: '#5E4AE3',
          600: '#532FDB',
          700: '#4627C2',
          800: '#391CAF',
          900: '#2B0F8C',
        },
        accent: {
          DEFAULT: '#00BFA6',
        },
      },
    },
  },
  plugins: [],
};
