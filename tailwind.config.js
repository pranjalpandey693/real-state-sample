/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        premium: '0 20px 40px -12px rgba(24, 24, 27, 0.22)',
      },
    },
  },
  plugins: [],
};
