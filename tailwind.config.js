/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // enables toggling via "dark" class on <html> or <body>
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#2B3044', // Midnight Sapphire
          50: '#f2f3f6',
          100: '#d9dce5',
          200: '#b3b6c9',
          300: '#8d91ad',
          400: '#676b91',
          500: '#2B3044',
          600: '#242839',
          700: '#1d212e',
          800: '#161923',
          900: '#0f1118',
        },
        slate: {
          DEFAULT: '#3E4459', // Charcoal Slate
          50: '#f5f6f8',
          100: '#e1e3ea',
          200: '#c3c7d4',
          300: '#a5abbf',
          400: '#878fa9',
          500: '#3E4459',
          600: '#353a4b',
          700: '#2b303d',
          800: '#21262f',
          900: '#171c21',
        },
        alabaster: {
          DEFAULT: '#F1F1F1', // Alabaster
          50: '#ffffff',
          100: '#fdfdfd',
          200: '#fbfbfb',
          300: '#f9f9f9',
          400: '#f5f5f5',
          500: '#F1F1F1',
          600: '#d3d3d3',
          700: '#b5b5b5',
          800: '#979797',
          900: '#7a7a7a',
        },
        gold: {
          DEFAULT: '#C5A775', // Polished Gold
          50: '#fbf8f3',
          100: '#f3e9d6',
          200: '#e7d2ae',
          300: '#dbbb85',
          400: '#cfA45d',
          500: '#C5A775',
          600: '#a98d5e',
          700: '#8b724b',
          800: '#6d5839',
          900: '#4f3e27',
        },
        rose: {
          DEFAULT: '#D1A1A2', // Dusty Rose
          50: '#fdf9f9',
          100: '#f9ecec',
          200: '#f2d6d6',
          300: '#eabebe',
          400: '#e1a7a7',
          500: '#D1A1A2',
          600: '#b98889',
          700: '#986f6f',
          800: '#775656',
          900: '#553d3d',
        },
      },
    },
  },
  plugins: [],
};
