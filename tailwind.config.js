/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'loading-sweep': 'loading-sweep 1.2s ease-in-out infinite',
        'rise-in': 'rise-in 260ms ease both',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Space Grotesk', 'Trebuchet MS', 'sans-serif'],
      },
      keyframes: {
        'loading-sweep': {
          from: {
            transform: 'translateX(-100%)',
          },
          to: {
            transform: 'translateX(340%)',
          },
        },
        'rise-in': {
          from: {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}
