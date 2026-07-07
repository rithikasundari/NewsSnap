/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        background: '#F8FAFC',
        surface: 'rgba(255, 255, 255, 0.7)',
        surfaceSolid: '#FFFFFF',
        primary: '#4F46E5', // Indigo 600
        primaryHover: '#4338CA', // Indigo 700
        accent: '#0EA5E9', // Sky 500
        textMain: '#0F172A', // Slate 900
        textMuted: '#64748B', // Slate 500
        borderLight: 'rgba(226, 232, 240, 0.6)'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
