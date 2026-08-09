import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

const items = [
  { type: 'text', content: '● Available for freelance work on Fiverr' },
  { type: 'link', href: 'https://wa.me/923135305649?text=Hi%20Muhammad%20Naeem%2C%20I%20want%20to%20discuss%20a%20project.', icon: 'whatsapp', content: '+92 313 5305649' },
  { type: 'divider' },
  { type: 'text', content: '⭐ 5.0 Rating · Full-Stack · MERN · .NET · FastAPI' },
  { type: 'link', href: 'https://www.fiverr.com/s/LdaERGp', icon: 'fiverr', content: 'Hire on Fiverr' },
  { type: 'divider' },
];

const AnnouncementBar = () => {
  return (
    <div
      className="relative z-[70] overflow-hidden"
      style={{
        height: '36px',
        borderBottom: '1px solid rgba(34,211,238,0.12)',
        background: 'var(--surface)',
      }}
    >
      {/* Left + right edge fade masks so text dissolves cleanly */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--surface), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, var(--surface), transparent)' }} />

      {/* Scrolling track — duplicated content for seamless loop */}
      <div className="flex items-center h-full" style={{ width: 'max-content', animation: 'marquee 32s linear infinite' }}>
        {[...Array(2)].map((_, copy) => (
          <React.Fragment key={copy}>
            {items.map((item, i) => {
              if (item.type === 'divider') {
                return (
                  <span key={`${copy}-d-${i}`} className="mx-6 text-[var(--text-muted)] select-none">·</span>
                );
              }
              if (item.type === 'link') {
                return (
                  <a
                    key={`${copy}-l-${i}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline transition-colors duration-200 whitespace-nowrap mr-4"
                    style={{ color: item.icon === 'whatsapp' ? '#22c55e' : 'var(--accent)', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {item.icon === 'whatsapp' ? <FaWhatsapp size={12} /> : <SiFiverr size={12} />}
                    {item.content}
                  </a>
                );
              }
              return (
                <span
                  key={`${copy}-t-${i}`}
                  className="whitespace-nowrap mr-4"
                  style={{ color: 'var(--text-secondary)', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {item.content}
                </span>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;