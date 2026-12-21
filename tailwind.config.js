/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F2E8',
        'cream-dark': '#EFE7D6',
        red: {
          DEFAULT: '#D9433D',
          dark: '#B9322D',
          light: '#F08A85',
        },
        forest: {
          DEFAULT: '#20543C',
          dark: '#163B29',
          light: '#3D7A5C',
        },
        yellow: {
          DEFAULT: '#F2C75C',
          dark: '#D9A93A',
          light: '#F8DE9A',
        },
        charcoal: '#252525',
        mint: {
          DEFAULT: '#C9DCCB',
          light: '#E2ECe3',
        },
        navy: {
          DEFAULT: '#233B59',
          light: '#3D5B80',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Be Vietnam Pro"', 'sans-serif'],
        hand: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      boxShadow: {
        magnet: '0 4px 0 rgba(37,37,37,0.9), 0 10px 24px rgba(37,37,37,0.22)',
        magnetSm: '0 3px 0 rgba(37,37,37,0.9), 0 6px 14px rgba(37,37,37,0.18)',
        sticker: '0 2px 0 rgba(37,37,37,0.85), 0 5px 12px rgba(37,37,37,0.15)',
      },
      keyframes: {
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        'twinkle': {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.4, transform: 'scale(0.8)' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 3s linear infinite',
        'float-y': 'float-y 5s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 2.2s ease-in-out infinite',
        wiggle: 'wiggle 3s ease-in-out infinite',
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        marquee: 'marquee 14s linear infinite',
      },
    },
  },
  plugins: [],
};
