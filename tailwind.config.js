/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#050D1A',
          900: '#0A192F',
          800: '#112240',
          700: '#1D3557',
        },
        electric: {
          500: '#2563EB',
          600: '#1D4ED8',
          400: '#3B82F6',
          50: '#EFF6FF',
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(10, 25, 47, 0.06)',
        'elevated': '0 12px 32px -4px rgba(10, 25, 47, 0.12)',
        'glow': '0 0 24px rgba(37, 99, 235, 0.25)',
      },
    },
  },
  plugins: [],
}
