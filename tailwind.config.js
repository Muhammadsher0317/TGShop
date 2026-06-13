/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tg: {
          bg: '#17212B',
          card: '#242F3D',
          card2: '#2B3A4A',
          accent: '#3390EC',
          accentDark: '#2B7BCB',
          green: '#4FCE5D',
          orange: '#F0A93B',
          muted: '#6C7883',
          text: '#FFFFFF',
          subtext: '#8E9AA6',
          divider: '#1E2A35',
        },
      },
      borderRadius: {
        xl2: '20px',
        xl3: '24px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(0, 0, 0, 0.25)',
        soft: '0 2px 8px rgba(0, 0, 0, 0.18)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
