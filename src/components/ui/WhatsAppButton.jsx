import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/923135305649?text=Hi%20Muhammad%20Naeem%2C%20I%27d%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[80] inline-flex items-center gap-3 rounded-full border border-[#1dbf73]/30 bg-[#0f1c15]/95 px-4 py-3 text-sm font-medium text-[#7ee787] shadow-2xl shadow-black/40 backdrop-blur-xl transition-transform hover:-translate-y-0.5"
    >
      <FaWhatsapp size={18} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;