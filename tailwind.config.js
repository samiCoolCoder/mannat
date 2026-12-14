/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#101D2B',
        steel: '#192F40',
        orange: {
          DEFAULT: '#F36B38',
          400: '#F58156',
          500: '#F36B38',
          600: '#E25526',
        },
        offwhite: '#F5F4F0',
        metal: '#A9B4BC',
        ink: '#18232E',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      maxWidth: {
        container: '1280px',
      },
      keyframes: {
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '40%': { opacity: '1' },
          '80%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'scroll-dot': 'scroll-dot 1.9s ease-in-out infinite',
        marquee: 'marquee 36s linear infinite',
        kenburns: 'kenburns 14s ease-out forwards',
      },
    },
  },
  plugins: [],
}
