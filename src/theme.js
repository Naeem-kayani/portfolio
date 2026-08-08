/**
 * ============================================================
 * CENTRAL DESIGN TOKENS — Used across ALL components
 * ============================================================
 */
export const theme = {
  colors: {
    bg: '#030810',
    bgAlt: '#070d1a',
    surface: '#0c1426',
    surfaceAlt: '#111d35',
    border: 'rgba(0,229,255,0.12)',
    accent: '#00e5ff',       // Neon Cyan — primary accent
    accentSoft: '#00b4cc',   // Softer cyan for text
    accentGlow: 'rgba(0,229,255,0.2)',
    purple: '#7c3aed',       // Secondary accent
    purpleGlow: 'rgba(124,58,237,0.2)',
    white: '#f1f5f9',
    muted: '#64748b',
    mutedLight: '#94a3b8',
  },
  fonts: {
    display: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
};

export default theme;
