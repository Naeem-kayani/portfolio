/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tokyo Night inspired palette
        background: '#0d1117',       // GitHub dark bg
        'bg-alt': '#10151c',
        surface: '#161b22',          // GitHub surface
        'surface-alt': '#1c2128',
        'surface-hover': '#21262d',
        border: '#30363d',
        accent: '#58a6ff',           // GitHub blue — primary
        'accent-2': '#7ee787',       // GitHub green — secondary
        'accent-3': '#d2a8ff',       // Purple — tertiary
        'accent-4': '#ffa657',       // Orange — quaternary
        primary: '#e6edf3',          // Main text
        secondary: '#8b949e',        // Secondary text
        muted: '#484f58',            // Muted text
        'muted-light': '#c9d1d9',    // Light muted
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'cursor-blink': 'blink 1s step-end infinite',
        'slide-up': 'slideUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(88,166,255,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(88,166,255,0.5)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
