/** @type {import('tailwindcss').Config} */

// main.css (legacy) is built around html { font-size: 10px } via Bootstrap 3, so
// Tailwind's rem-based scale would render at 62.5%. Map the scale to px instead.
const px = (n) => `${n}px`;
const spacingSteps = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96];

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  corePlugins: {
    preflight: false,
    visibility: false,
    container: false,
  },
  theme: {
    spacing: {
      px: '1px',
      ...Object.fromEntries(spacingSteps.map((k) => [k, px(k * 4)])),
    },
    fontSize: {
      xs: ['12px', '16px'],
      sm: ['14px', '20px'],
      base: ['16px', '24px'],
      lg: ['18px', '28px'],
      xl: ['20px', '28px'],
      '2xl': ['24px', '32px'],
      '3xl': ['30px', '36px'],
      '4xl': ['36px', '40px'],
    },
    borderRadius: {
      none: '0px',
      sm: '2px',
      DEFAULT: '4px',
      md: '6px',
      lg: '8px',
      xl: '12px',
      '2xl': '16px',
      '3xl': '24px',
      full: '9999px',
    },
    extend: {},
  },
  plugins: [],
}
