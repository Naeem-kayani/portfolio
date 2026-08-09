import React, { useEffect, useState } from 'react';
import { personalData } from '../../data/personal';
import { FaGithub } from 'react-icons/fa';

const navLinks = [
  { label: 'About',      href: '#about',      num: '01', type: 'anchor' },
  { label: 'Work',       href: '#projects',   num: '02', type: 'anchor' },
  { label: 'Services',   href: '#services',   num: '03', type: 'anchor' },
  { label: 'Experience', href: '#experience', num: '04', type: 'anchor' },
  { label: 'Skills',     href: '#skills',     num: '05', type: 'anchor' },
  { label: 'Contact',    href: '#contact',    num: '06', type: 'anchor' },
  { label: 'Resume',     href: personalData.resumeUrl || '#', num: '07', type: 'external' },
];

const Logo = () => (
  <a href="#hero" className="flex items-center gap-2.5 no-underline group">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1"/>
      <path d="M9 11L5 16L9 21"  stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23 11L27 16L23 21" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 20L19 12" stroke="var(--accent-green,#22c55e)" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
    <span className="font-mono text-sm font-semibold">
      <span style={{ color: 'var(--accent)' }}>naeem</span>
      <span style={{ color: 'var(--text-muted)' }}>.</span>
      <span style={{ color: 'var(--text-secondary)' }}>dev</span>
    </span>
  </a>
);

const Navbar = () => {
  const [scrolled,       setScrolled]       = useState(false);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .filter(l => l.type === 'anchor')
      .map(l => l.href.replace('#', ''));
    sections.push('hero');

    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { threshold: 0.3 }
    );
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const renderLink = ({ label, href, num, type }) => {
    const isActive = type === 'anchor' && activeSection === href.replace('#', '');
    const sharedStyle = {
      color:      isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
      background: isActive ? 'var(--surface-alt, var(--surface))' : 'transparent',
      border:     isActive ? '1px solid rgba(34,211,238,0.22)' : '1px solid transparent',
    };
    const cls = 'relative group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs no-underline transition-all duration-200';
    const props = {
      className: cls,
      style: sharedStyle,
      onMouseEnter: e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--surface-hover)'; }},
      onMouseLeave: e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent'; }},
    };
    return type === 'external'
      ? <a key={href} href={href} target="_blank" rel="noopener noreferrer" {...props}><span style={{ color: 'var(--text-muted)', fontSize:'10px' }}>{num}</span> {label}</a>
      : <a key={href} href={href} {...props}><span style={{ color: 'var(--text-muted)', fontSize:'10px' }}>{num}</span> {label}</a>;
  };

  return (
    <header
      className="sticky top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'var(--surface)' : 'transparent',
        backdropFilter:   'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom:     scrolled ? '1px solid var(--border)' : '1px solid transparent',
        padding:          scrolled ? '10px 0' : '16px 0',
      }}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">

        <Logo />

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {navLinks.map(renderLink)}
        </nav>

        {/* Right CTA */}
        <div className="hidden xl:flex items-center gap-3">
          <a href={personalData.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs no-underline transition-all duration-200"
            style={{ border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)'; e.currentTarget.style.color = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)';            e.currentTarget.style.color = 'var(--text-secondary)'; }}>
            <FaGithub size={13} /> GitHub
          </a>
          <a href="#contact" className="btn-primary" style={{ padding: '8px 18px', fontSize: '12px' }}>
            Let&apos;s Work Together
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="xl:hidden p-2 rounded-[10px] transition-colors"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
          onClick={() => setMenuOpen(!menuOpen)}>
          <div className="w-4 space-y-[4px]">
            <span className={`block h-px transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`}
              style={{ background: menuOpen ? 'var(--accent)' : 'var(--text-secondary)' }} />
            <span className={`block h-px transition-all duration-200 ${menuOpen ? 'opacity-0 w-0' : 'w-full'}`}
              style={{ background: 'var(--text-secondary)' }} />
            <span className={`block h-px transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}
              style={{ background: menuOpen ? 'var(--accent)' : 'var(--text-secondary)' }} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`xl:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-[34rem]' : 'max-h-0'}`}
        style={{ borderTop: menuOpen ? `1px solid var(--border)` : 'none', background: 'var(--surface)', backdropFilter: 'blur(18px)' }}>
        <div className="px-6 py-5 space-y-1">
          {navLinks.map(({ label, href, num, type }) => {
            const shared = 'flex items-center gap-3 px-3 py-3 rounded-[12px] font-mono text-sm no-underline transition-colors';
            const itemProps = {
              className: shared,
              style: { color: 'var(--text-secondary)' },
              onMouseEnter: e => { e.currentTarget.style.background = 'var(--surface-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; },
              onMouseLeave: e => { e.currentTarget.style.background = 'transparent';           e.currentTarget.style.color = 'var(--text-secondary)'; },
            };
            return type === 'external'
              ? <a key={href} href={href} target="_blank" rel="noopener noreferrer" {...itemProps}><span style={{ color: 'var(--text-muted)', fontSize:'11px' }}>{num}</span>{label}</a>
              : <a key={href} href={href} onClick={() => setMenuOpen(false)} {...itemProps}><span style={{ color: 'var(--text-muted)', fontSize:'11px' }}>{num}</span>{label}</a>;
          })}
          <div className="pt-4">
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">
              Let&apos;s Work Together
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
