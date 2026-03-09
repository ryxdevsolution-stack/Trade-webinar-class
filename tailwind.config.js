/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6500',
          amber:  '#F5A623',
          hero:   '#111111',
          warm:   '#FFF8F3',
          card:   '#FFFFFF',
          border: '#E8E8E8',
          muted:  '#6B7280',
          dark:   '#111111',
          text:   '#1A1A1A',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        meteor: 'meteor 5s linear infinite',
      },
      keyframes: {
        meteor: {
          '0%':   { transform: 'rotate(215deg) translateX(0)',      opacity: '1' },
          '70%':  { opacity: '1' },
          '100%': { transform: 'rotate(215deg) translateX(-500px)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
