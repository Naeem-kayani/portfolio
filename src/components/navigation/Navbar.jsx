import React, { useEffect, useState } from 'react';
import { personalData } from '../../data/personal';
import { FaGithub } from 'react-icons/fa';

const navLinks = [
  { label: 'About', href: '#about', num: '01', type: 'anchor' },
  { label: 'Work', href: '#projects', num: '02', type: 'anchor' },
  { label: 'Services', href: '#services', num: '03', type: 'anchor' },
  { label: 'Experience', href: '#experience', num: '04', type: 'anchor' },
  { label: 'Skills', href: '#skills', num: '05', type: 'anchor' },
  { label: 'Contact', href: '#contact', num: '06', type: 'anchor' },
  { label: 'Resume', href: personalData.resumeUrl || '#', num: '07', type: 'external' },
];

const Logo = () => (
  <a href="#hero" className="flex items-center gap-2.5 no-underline group">
    {/* Custom SVG logo */}
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="8" fill="#161b22" stroke="#30363d" strokeWidth="1"/>
      {/* Code brackets */}
      <path d="M9 11L5 16L9 21" stroke="#58a6ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23 11L27 16L23 21" stroke="#d2a8ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      {/* NK initials slash */}
      <path d="M13 20L19 12" stroke="#7ee787" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
    <span className="font-mono text-sm font-semibold">
      <span className="syntax-blue">naeem</span>
      <span className="text-muted">.</span>
      <span className="syntax-green">dev</span>
    </span>
  </a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section detection for styling navigation links
  useEffect(() => {
    const sections = navLinks
      .filter((l) => l.type === 'anchor')
      .map((l) => l.href.replace('#', ''));
    
    // Add hero manually since it's not in the main navLinks text but we want to track it
    sections.push('hero');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const renderNavItem = ({ label, href, num, type }) => {
    const isActive = type === 'anchor' && activeSection === href.replace('#', '');
    const classes = 'relative group inline-flex items-center gap-1.5 px-3 py-2 rounded-full font-mono text-xs no-underline transition-all duration-200';

    if (type === 'external') {
      return (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          style={{
            color: isActive ? '#e6edf3' : '#8b949e',
            background: isActive ? '#21262d' : 'transparent',
          }}
        >
          <span className="text-muted text-[10px]">{num}</span>
          <span className="group-hover:text-primary transition-colors">{label}</span>
        </a>
      );
    }

    return (
      <a
        key={href}
        href={href}
        className={classes}
        style={{
          color: isActive ? '#e6edf3' : '#8b949e',
          background: isActive ? '#21262d' : 'transparent',
          border: isActive ? '1px solid rgba(88,166,255,0.25)' : '1px solid transparent',
        }}
      >
        <span className="text-muted text-[10px]">{num}</span>
        <span className="group-hover:text-primary transition-colors">{label}</span>
      </a>
    );
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 mt-3 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(13,17,23,0.82)' : 'rgba(13,17,23,0.36)',
        backdropFilter: 'blur(18px)',
        borderBottom: scrolled ? '1px solid rgba(48,54,61,0.8)' : '1px solid rgba(48,54,61,0.25)',
        padding: scrolled ? '10px 0' : '16px 0',
      }}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">

        <Logo />

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-1 flex-wrap justify-center">
          {navLinks.map(renderNavItem)}
        </nav>

        {/* Right */}
        <div className="hidden xl:flex items-center gap-2">
          <a href={personalData.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full font-mono text-xs text-secondary hover:text-primary transition-all no-underline"
            style={{ border: '1px solid #30363d' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#58a6ff50'; e.currentTarget.style.background = 'rgba(88,166,255,0.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#30363d'; e.currentTarget.style.background = 'transparent'; }}>
            <FaGithub size={13} /> GitHub
          </a>
          <a href="#contact" className="btn-primary !px-4 !py-2 text-xs" style={{ fontSize: '11px' }}>
            Let&apos;s Work Together
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="xl:hidden p-2 rounded-full text-secondary"
          style={{ background: '#161b22', border: '1px solid #30363d' }}
          onClick={() => setMenuOpen(!menuOpen)}>
          <div className="w-4 space-y-[4px]">
            <span className={`block h-px transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[5px] bg-accent' : 'bg-secondary'}`} />
            <span className={`block h-px bg-secondary transition-all duration-200 ${menuOpen ? 'opacity-0 w-0' : 'w-full'}`} />
            <span className={`block h-px transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[5px] bg-accent' : 'bg-secondary'}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`xl:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-[34rem]' : 'max-h-0'}`}
        style={{ borderTop: menuOpen ? '1px solid #21262d' : 'none', background: 'rgba(13,17,23,0.96)', backdropFilter: 'blur(18px)' }}>
        <div className="px-6 py-5 space-y-1">
          {navLinks.map(({ label, href, num, type }) => {
            const shared = 'flex items-center gap-3 px-3 py-3 rounded-xl font-mono text-sm text-secondary hover:text-primary no-underline transition-colors';

            if (type === 'external') {
              return (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={shared}
                  onMouseEnter={e => { e.currentTarget.style.background = '#161b22'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <span className="text-muted text-xs">{num}</span>
                  {label}
                </a>
              );
            }

            return (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={shared}
                onMouseEnter={e => { e.currentTarget.style.background = '#161b22'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                <span className="text-muted text-xs">{num}</span>
                {label}
              </a>
            );
          })}
          <div className="flex gap-2 pt-4">
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary text-xs flex-1 text-center justify-center">
              Let&apos;s Work Together
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
