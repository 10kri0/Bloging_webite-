import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#101828',
        paper: '#fafafa',
        moss: '#4f6f52',
        coral: '#d96f52',
        skybrand: '#2f80ed',
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(16, 24, 40, 0.35)',
      },
    },
  },
  plugins: [typography],
};
