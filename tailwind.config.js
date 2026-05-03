/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f4f6fb',
          100: '#e8ecf6',
          200: '#cfd8ea',
          300: '#a8b4cd',
          400: '#7c89a4',
          500: '#5c677e',
          600: '#474f63',
          700: '#3a4154',
          800: '#2c3242',
          900: '#151a28',
        },
        brand: {
          navy: '#0c1222',
          saffron: '#ea580c',
          gold: '#d97706',
          teal: '#0d9488',
          mint: '#99f6e4',
          iris: '#6366f1',
        },
        accent: {
          DEFAULT: '#0d9488',
          soft: '#5eead4',
          deep: '#0f766e',
        },
      },
      boxShadow: {
        soft: '0 18px 50px -12px rgba(15, 23, 42, 0.15)',
        glow: '0 0 0 1px rgba(255,255,255,0.6), 0 24px 48px -16px rgba(13,148,136,0.22)',
        card: '0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 20px 40px -12px rgba(13, 148, 136, 0.12)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(ellipse 100% 70% at 50% -30%, rgba(13,148,136,0.22), transparent 55%)',
        'mesh':
          'linear-gradient(135deg, rgba(99,102,241,0.07) 0%, transparent 42%, rgba(13,148,136,0.09) 100%)',
        'grain':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        float: 'float 14s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(2%, -3%) scale(1.03)' },
          '66%': { transform: 'translate(-2%, 2%) scale(0.98)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
