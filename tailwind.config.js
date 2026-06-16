/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tg: {
          bg:         '#0F1923',
          card:       '#1A2535',
          card2:      '#212E40',
          accent:     '#3390EC',
          accentDark: '#1A6BB5',
          green:      '#4FCE5D',
          orange:     '#F0A93B',
          muted:      '#5A6778',
          text:       '#F0F4F8',
          subtext:    '#7A8B9A',
          divider:    '#1C2A38',
        },
      },
      borderRadius: {
        xl2: '18px',
        xl3: '24px',
        xl4: '32px',
      },
      boxShadow: {
        card:   '0 8px 32px rgba(0,0,0,0.4)',
        soft:   '0 2px 12px rgba(0,0,0,0.25)',
        glow:   '0 0 24px rgba(51,144,236,0.25)',
        'glow-orange': '0 0 20px rgba(240,169,59,0.2)',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #3390EC 0%, #1A6BB5 100%)',
        'gradient-gold':   'linear-gradient(135deg, #F0A93B 0%, #E07820 100%)',
        'gradient-dark':   'linear-gradient(180deg, #1A2535 0%, #0F1923 100%)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      animation: {
        'float':    'float 3s ease-in-out infinite',
        'shimmer':  'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
