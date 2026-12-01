/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FBFAF4',
        paper: '#FFFFFF',
        // Hijau tombol & judul (sesuai mockup)
        primary: {
          DEFAULT: '#05613F',
          hover: '#04503A',
          light: '#0A7A55',
          dark: '#0F4A3B'
        },
        // Mint untuk tab aktif, banner, dan latar ikon
        secondary: {
          DEFAULT: '#E3F1EC',
          light: '#EEF5F0',
          dark: '#BFD9CE'
        },
        // Krem/pasir untuk badge dan chip
        sand: {
          DEFAULT: '#F5E5C4',
          light: '#FAF5E6',
          dark: '#E6D2A2'
        },
        accent: {
          DEFAULT: '#D64545',
          hover: '#B93636',
          light: '#E87C7C',
          dark: '#8F2A2A'
        },
        gold: {
          DEFAULT: '#E0A93A',
          light: '#F0C86A',
          dark: '#9A6F17'
        },
        charcoal: {
          DEFAULT: '#17201C',
          muted: '#4F5E57',
          light: '#74837C'
        },
        line: {
          DEFAULT: '#E4EAE3',
          soft: '#EFF2EC'
        }
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft':      '0 4px 16px -6px rgba(20, 60, 45, 0.12), 0 1px 3px rgba(20, 60, 45, 0.05)',
        'card':      '0 10px 28px -10px rgba(20, 60, 45, 0.18), 0 2px 6px rgba(20, 60, 45, 0.05)',
        'elevation': '0 20px 44px -16px rgba(20, 60, 45, 0.28)',
        'nav':       '0 8px 30px -10px rgba(20, 60, 45, 0.22), 0 1px 3px rgba(20, 60, 45, 0.06)',
        'glow-primary': '0 0 20px rgba(5, 97, 63, 0.25)',
        'glow-accent':  '0 0 20px rgba(214, 69, 69, 0.25)',
        'glow-gold':    '0 0 20px rgba(224, 169, 58, 0.35)',
        'inner-soft': 'inset 0 2px 8px rgba(20, 60, 45, 0.06)',
      },
      backgroundImage: {
        'gradient-cultural':  'linear-gradient(135deg, #05613F 0%, #04503A 100%)',
        'gradient-warm':      'linear-gradient(180deg, #FBFAF4 0%, #EEF5F0 100%)',
        'gradient-hero':      'linear-gradient(170deg, #FCF8EE 0%, #F2F6EC 55%, #E6F0E9 100%)',
        'gradient-banner':    'linear-gradient(120deg, #F3F7F0 0%, #E7F1EA 60%, #DCEBE3 100%)',
        'gradient-btn':       'linear-gradient(180deg, #08704A 0%, #05563A 100%)',
      },
      animation: {
        'fadeIn':          'fadeIn 0.5s ease-out forwards',
        'slideUp':         'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scaleIn':         'scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float':           'floatGentle 6s ease-in-out infinite',
        'float-slow':      'floatGentle 9s ease-in-out infinite 2s',
        'float-xslow':     'floatGentle 12s ease-in-out infinite 1s',
        'spin-slow':       'spinSlow 20s linear infinite',
        'pulse-glow':      'pulseGlow 2.5s ease-in-out infinite',
        'bounce-short':    'bounceShort 2s ease-in-out infinite',
        'gradient-text':   'textShimmer 5s ease infinite',
        'wave-1': 'wave-bar 0.7s ease-in-out infinite',
        'wave-2': 'wave-bar 0.9s ease-in-out infinite 0.15s',
        'wave-3': 'wave-bar 0.6s ease-in-out infinite 0.3s',
        'wave-4': 'wave-bar 0.8s ease-in-out infinite 0.1s',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(8px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(24px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.95)' },
          'to':   { opacity: '1', transform: 'scale(1)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-8px) rotate(1deg)' },
          '66%': { transform: 'translateY(-4px) rotate(-0.5deg)' },
        },
        spinSlow: {
          'from': { transform: 'rotate(0deg)' },
          'to':   { transform: 'rotate(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(36, 76, 58, 0.15)' },
          '50%': { boxShadow: '0 0 0 10px rgba(36, 76, 58, 0)' },
        },
        bounceShort: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        textShimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'wave-bar': {
          '0%, 100%': { height: '4px' },
          '50%': { height: '18px' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
