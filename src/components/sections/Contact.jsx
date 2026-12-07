import React from 'react';
import { personalData } from '../../data/personal';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaCalendarAlt } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

const Contact = () => {
  return (
    <>
      <div className="section-beam" />
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <p className="section-label justify-center mb-4">Start a Conversation</p>
            <h2 className="section-title text-4xl md:text-5xl mb-4">
              Let&apos;s Build <span className="text-gradient">Together.</span>
            </h2>
            <p
              className="text-base max-w-xl mx-auto leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Available for remote Full-Stack / Applied AI engineering roles, custom SaaS builds, Local SEO &amp; 24/7 AI automation systems. Typical reply time: under 2 hours.
            </p>
          </div>

          {/* 3 Primary Conversion Channels */}
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            <a
              href={personalData.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 p-6 rounded-2xl no-underline transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(34,211,238,0.35)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.3)' }}
              >
                <FaCalendarAlt size={20} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
                  Google Meet
                </p>
                <p className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                  Book 15-Min Call
                </p>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Pick any slot in your timezone — instant Google Meet link via Cal.com.
                </p>
              </div>
            </a>

            <a
              href={personalData.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 p-6 rounded-2xl no-underline transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(16,185,129,0.35)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)' }}
              >
                <FaWhatsapp size={22} style={{ color: '#22c55e' }} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: '#22c55e' }}>
                  WhatsApp
                </p>
                <p className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                  Instant Direct Chat
                </p>
                <p className="text-xs mt-1.5 font-mono" style={{ color: 'var(--text-muted)' }}>
                  +92 313 5305649
                </p>
              </div>
            </a>

            <a
              href={`mailto:${personalData.email}`}
              className="group flex flex-col gap-4 p-6 rounded-2xl no-underline transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(129,140,248,0.12)', border: '1px solid rgba(129,140,248,0.3)' }}
              >
                <FaEnvelope size={20} style={{ color: '#818cf8' }} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: '#818cf8' }}>
                  Direct Email
                </p>
                <p className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                  Studio &amp; Hiring
                </p>
                <p className="text-xs mt-1.5 font-mono" style={{ color: 'var(--text-muted)' }}>
                  {personalData.email}
                </p>
              </div>
            </a>
          </div>

          {/* Secondary Verified Links Row */}
          <div className="flex items-center justify-center gap-4 flex-wrap mt-10">
            {[
              { href: personalData.fiverr, icon: SiFiverr, label: 'Fiverr 5.0★ Escrow', color: '#10b981' },
              { href: personalData.github, icon: FaGithub, label: 'GitHub', color: 'var(--text-primary)' },
              { href: personalData.linkedin, icon: FaLinkedin, label: 'LinkedIn', color: '#38bdf8' },
            ].map(({ href, icon: Icon, label, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color,
                }}
              >
                <Icon size={15} /> {label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
