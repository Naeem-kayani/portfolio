import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { personalData } from '../../data/personal';

const socials = [
  { href: personalData.github,   icon: FaGithub,   label: 'GitHub',   sub: 'Source code' },
  { href: personalData.linkedin, icon: FaLinkedin, label: 'LinkedIn', sub: 'Network' },
  { href: personalData.whatsapp, icon: FaWhatsapp, label: 'WhatsApp', sub: 'Chat' },
  { href: personalData.fiverr,   icon: SiFiverr,   label: 'Fiverr',   sub: 'Freelance' },
  { href: `mailto:${personalData.email}`, icon: FaEnvelope, label: 'Email', sub: 'Direct' },
];

const Footer = () => (
  <footer className="relative overflow-hidden pt-20 pb-10" style={{ background: 'var(--bg)' }}>
    <div className="absolute inset-x-0 top-0 h-px"
      style={{ background: 'linear-gradient(to right, transparent, var(--border) 30%, var(--border) 70%, transparent)' }} />

    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="rounded-[20px] p-8 md:p-10"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-start">

          {/* Left */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>Closing note</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4" style={{ color: 'var(--text-primary)' }}>
              Let's build something meaningful.
            </h2>
            <p className="leading-relaxed mb-8 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {personalData.name} · {personalData.title}. Building reliable products, clean systems, and freelance work that stays honest about scope and impact.
            </p>
            <div className="flex flex-wrap gap-3">
              {['#hero','#projects','#services','#contact'].map((h, i) => (
                <a key={h} href={h} className="btn-outline" style={{ padding:'8px 20px', fontSize:'12px' }}>
                  {['Home','Work','Services','Contact'][i]}
                </a>
              ))}
            </div>
          </div>

          {/* Right — social links */}
          <div className="space-y-3">
            {socials.map(({ href, icon: Icon, label, sub }) => (
              <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[12px] px-4 py-3.5 no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.3)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                <span className="flex items-center gap-3 text-sm font-medium"><Icon size={16} /> {label}</span>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{sub}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px" style={{ background: 'var(--border)' }} />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs"
          style={{ color: 'var(--text-muted)' }}>
          <p>Copyright © {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
          <p className="font-mono">Full-Stack Software Engineer</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;