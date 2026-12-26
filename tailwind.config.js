/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          50: '#E9EDF3',
          100: '#C9D4E4',
          700: '#0E2C52',
          900: '#081A32',
        },
        ocean: {
          DEFAULT: '#0081A7',
          50: '#E3F4F8',
          600: '#006E90',
        },
        leaf: {
          DEFAULT: '#58B13F',
          50: '#EBF7E7',
          600: '#4A9636',
        },
        steel: {
          DEFAULT: '#5A6578',
          50: '#F1F2F4',
        },
        soft: '#F8F9FA',
      },
      fontFamily: {
        sans: ['Cairo', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '68ch',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,37,69,0.06), 0 1px 0 rgba(11,37,69,0.04)',
        cardHover: '0 12px 24px -8px rgba(11,37,69,0.18)',
      },
      keyframes: {
        stampIn: {
          '0%': { opacity: 0, transform: 'scale(0.9) rotate(-4deg)' },
          '100%': { opacity: 1, transform: 'scale(1) rotate(-4deg)' },
        },
      },
      animation: {
        stampIn: 'stampIn 0.6s ease-out',
      },
    },
  },
  plugins: [],
};
