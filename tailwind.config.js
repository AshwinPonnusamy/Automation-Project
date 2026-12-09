/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#F7F8FC',
        ink: {
          DEFAULT: '#111322',
          muted: '#565B73',
          subtle: '#8A90A6',
        },
        border: {
          DEFAULT: '#E6E8F0',
          strong: '#D1D5E4',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 19, 34, 0.04), 0 4px 12px rgba(17, 19, 34, 0.03)',
        elevated: '0 8px 28px rgba(17, 19, 34, 0.08), 0 1px 3px rgba(17, 19, 34, 0.05)',
        phone: '0 24px 60px -12px rgba(17, 19, 34, 0.22), 0 0 0 1px rgba(17, 19, 34, 0.08)',
      },
    },
  },
  plugins: [],
};
