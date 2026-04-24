/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#081122',
        panel: '#0f1b33',
        accent: '#38bdf8',
        success: '#22c55e',
        danger: '#ef4444',
        warning: '#f59e0b',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56, 189, 248, 0.12), 0 18px 40px rgba(8, 15, 30, 0.45)',
      },
      fontFamily: {
        display: ['"Bahnschrift"', '"Trebuchet MS"', 'sans-serif'],
        sans: ['"Segoe UI Variable"', '"Segoe UI"', '"Trebuchet MS"', 'sans-serif'],
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulseSoft: 'pulseSoft 2.5s ease-in-out infinite',
        slideIn: 'slideIn 0.5s ease-out',
        dash: 'dash 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.65 },
          '50%': { opacity: 1 },
        },
        slideIn: {
          from: { opacity: 0, transform: 'translateY(14px)' },
          to: { opacity: 1, transform: 'translateY(0px)' },
        },
        dash: {
          from: { strokeDashoffset: 160 },
          to: { strokeDashoffset: 0 },
        },
      },
    },
  },
  plugins: [],
};
