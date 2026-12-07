import React, { useEffect, useState } from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';

const ThemeToggle = ({ isDark, onToggle }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="fixed z-[200] w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500"
      style={{
        bottom: '4.75rem',
        right: '1.25rem',
        background: 'var(--surface)',
        border: '1px solid rgba(var(--accent-rgb,34,211,238),0.35)',
        color: 'var(--accent)',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 8px 28px rgba(0,0,0,0.3)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(60px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.08) rotate(15deg)';
        e.currentTarget.style.boxShadow = '0 0 24px rgba(var(--accent-rgb,34,211,238),0.4), 0 8px 28px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.3)';
      }}
    >
      {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
    </button>
  );
};

export default ThemeToggle;
