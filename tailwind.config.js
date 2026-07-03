/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f0f0f',
        secondary: '#2c2c2c',
        accent: '#3b82f6',
        accentDark: '#2563eb',
        accentLight: '#60a5fa',
        glass: 'rgba(255, 255, 255, 0.3)',
        glassLight: 'rgba(255, 255, 255, 0.4)',
        glassBorder: 'rgba(255, 255, 255, 0.5)',
        bg: '#f0f4ff',
        bgLight: '#f8fafc',
        card: 'rgba(255, 255, 255, 0.5)',
        text: '#0f0f0f',
        textLight: '#64748b',
        border: 'rgba(255, 255, 255, 0.3)',
        blue: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
        },
        cyan: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 4px 20px rgba(59, 130, 246, 0.1), 0 1px 2px rgba(0, 0, 0, 0.04)',
        glassHover: '0 8px 32px rgba(59, 130, 246, 0.15), 0 2px 4px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
