/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — Blue
        primary: {
          50: '#EEF2FF',
          100: '#DDE5FF',
          200: '#BBCBFF',
          300: '#8FA8FF',
          400: '#5C7CFF',
          500: '#2E5AFF', // brand primary
          600: '#1E43E0',
          700: '#1733AF',
          800: '#152B87',
          900: '#132667',
          950: '#0C1740',
        },
        // Secondary — Indigo
        indigo: {
          500: '#4F3CC9',
          600: '#4130A8',
          700: '#332586',
        },
        // Accent — Cyan
        accent: {
          400: '#3FD4F0',
          500: '#17C3E8',
          600: '#0EA5C9',
        },
        // Support — Purple
        support: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        // Neutral — Slate (extended dark)
        ink: {
          25: '#F8FAFC',
          50: '#F1F5F9',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#64748B',
          500: '#475569',
          600: '#334155',
          700: '#1E293B',
          800: '#152036',
          900: '#0F1729',
          950: '#0B1120', // dark mode canvas
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 41, 0.04), 0 8px 24px -8px rgba(15, 23, 41, 0.10)',
        lift: '0 4px 12px rgba(15, 23, 41, 0.06), 0 24px 48px -16px rgba(46, 90, 255, 0.18)',
        glow: '0 0 0 1px rgba(46, 90, 255, 0.15), 0 8px 40px -8px rgba(46, 90, 255, 0.35)',
      },
      backgroundImage: {
        'flow-grid':
          'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.16) 1px, transparent 0)',
        'brand-gradient': 'linear-gradient(135deg, #2E5AFF 0%, #4F3CC9 55%, #17C3E8 100%)',
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        dash: 'dash 1.8s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
