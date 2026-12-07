import React from 'react';
import { FaWhatsapp, FaCalendarAlt } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { personalData } from '../../data/personal';

const AnnouncementBar = () => {
  return (
    <div
      className="relative z-[70] border-b"
      style={{
        borderColor: 'rgba(34,211,238,0.16)',
        background: 'var(--bg-alt)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
        <div className="flex items-center gap-3 flex-wrap" style={{ color: 'var(--text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            ● Available for Remote Engineering &amp; AI Projects
          </span>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="hidden sm:inline">
            ★ 5.0 Verified UK · US · Canada · 12+ Systems Shipped
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={personalData.calBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 no-underline hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <FaCalendarAlt size={11} /> Free 15-Min Call
          </a>
          <a
            href={personalData.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 no-underline hover:underline text-emerald-400"
          >
            <SiFiverr size={12} /> Fiverr 5.0★
          </a>
          <a
            href={personalData.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 no-underline hover:underline text-emerald-400"
          >
            <FaWhatsapp size={12} /> +92 313 5305649
          </a>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
