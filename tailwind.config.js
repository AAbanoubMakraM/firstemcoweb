// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'google-sans': ['Google Sans Flex', 'system-ui', 'sans-serif'],
      },
      zIndex: {
        '100': '100',
      },
    },
  },
  plugins: [],
}