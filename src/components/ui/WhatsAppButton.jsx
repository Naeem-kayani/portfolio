import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Slight delay so it slides in gracefully after page load
    const t = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href="https://wa.me/923135305649?text=Hi%20Muhammad%20Naeem%2C%20I%27d%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 z-[200] inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold no-underline transition-all duration-500"
      style={{
        bottom: '1.25rem',
        background: 'rgba(21, 128, 61, 0.95)',
        border: '1px solid rgba(34,197,94,0.4)',
        color: '#fff',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(34,197,94,0.2)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(60px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.5), 0 0 24px rgba(34,197,94,0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(34,197,94,0.2)';
      }}
    >
      <FaWhatsapp size={18} />
      <span className="hidden sm:inline font-mono text-xs tracking-wide">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;