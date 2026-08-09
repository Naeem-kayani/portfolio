/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',   // class-based dark mode toggle
  theme: {
    extend: {
      colors: {
        // ── CSS-variable–driven tokens (light & dark) ─────────────
        background:       'var(--bg)',
        'bg-alt':         'var(--bg-alt)',
        surface:          'var(--surface)',
        'surface-alt':    'var(--surface-alt)',
        'surface-hover':  'var(--surface-hover)',
        border:           'var(--border)',
        primary:          'var(--text-primary)',
        secondary:        'var(--text-secondary)',
        muted:            'var(--text-muted)',
        'muted-light':    'var(--text-muted-light)',

        // ── Fixed accent palette (ONE primary = cyan) ─────────────
        accent:   '#22d3ee',   // cyan-400 — primary accent
        'accent-2': '#22c55e', // green   — status only
        'accent-3': '#64748b', // slate   — neutral accents
        'accent-4': '#f59e0b', // amber   — star ratings
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'spin-slow':    'spin 12s linear infinite',
        'float':        'float 6s ease-in-out infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'cursor-blink': 'blink 1s step-end infinite',
        'slide-up':     'slideUp 0.6s ease forwards',
        'fade-in':      'fadeIn 0.8s ease forwards',
        'marquee':      'marquee 28s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(34,211,238,0.2)' },
          '50%':      { boxShadow: '0 0 40px rgba(34,211,238,0.5)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      borderRadius: {
        card: '16px',   // global card radius
      },
    },
  },
  plugins: [],
};
