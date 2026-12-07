import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaCalendarAlt } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { personalData } from '../../data/personal';

const socials = [
  { href: personalData.calBookingUrl, icon: FaCalendarAlt, label: 'Book 15-Min Google Meet', sub: 'Cal.com' },
  { href: personalData.fiverr, icon: SiFiverr, label: 'Fiverr 5.0★ Escrow', sub: 'UK · US · CA' },
  { href: personalData.github, icon: FaGithub, label: 'GitHub', sub: 'Repositories' },
  { href: personalData.linkedin, icon: FaLinkedin, label: 'LinkedIn', sub: 'Profile' },
  { href: personalData.whatsapp, icon: FaWhatsapp, label: 'WhatsApp', sub: '+92 313 5305649' },
  { href: `mailto:${personalData.email}`, icon: FaEnvelope, label: 'Direct Email', sub: personalData.email },
];

const Footer = () => (
  <footer className="relative overflow-hidden pt-16 pb-10" style={{ background: 'var(--bg)' }}>
    <div
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: 'linear-gradient(to right, transparent, var(--border) 30%, var(--border) 70%, transparent)' }}
    />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div
        className="rounded-2xl p-8 md:p-10"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
              ScalePilot Studio · Muhammad Naeem Kayani
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4" style={{ color: 'var(--text-primary)' }}>
              Engineering Reliable AI &amp; Web Systems.
            </h2>
            <p className="leading-relaxed mb-8 text-sm max-w-lg" style={{ color: 'var(--text-secondary)' }}>
              Applied AI Systems Architect &amp; Full-Stack Engineer delivering high-speed websites, multi-agent automation, and production software worldwide.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                ['#hero', 'Home'],
                ['#projects', 'Systems'],
                ['#services', 'Services'],
                ['#experience', 'Experience'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="btn-outline" style={{ padding: '8px 18px', fontSize: '12px' }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {socials.map(({ href, icon: Icon, label, sub }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl px-4 py-3 no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="flex items-center gap-3 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <Icon size={14} style={{ color: 'var(--accent)' }} /> {label}
                </span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {sub}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="my-8 h-px" style={{ background: 'var(--border)' }} />

        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <p>© {new Date().getFullYear()} {personalData.name} · ScalePilot Studio. All rights reserved.</p>
          <p className="font-mono">Applied AI Systems · Full-Stack Engineering · Local SEO</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
