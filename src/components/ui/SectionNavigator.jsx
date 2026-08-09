import React, { useEffect, useState } from 'react';

const sections = [
  { id: 'hero',       label: 'Home',       num: '00' },
  { id: 'about',      label: 'About',      num: '01' },
  { id: 'skills',     label: 'Skills',     num: '02' },
  { id: 'projects',   label: 'Projects',   num: '03' },
  { id: 'services',   label: 'Services',   num: '04' },
  { id: 'experience', label: 'Experience', num: '05' },
  { id: 'contact',    label: 'Contact',    num: '06' },
];

const SectionNavigator = () => {
  const [active,          setActive]          = useState('hero');
  const [scrollProgress,  setScrollProgress]  = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); },
      { threshold: 0.3 }
    );
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });

    const onScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      setScrollProgress(window.scrollY / max);
    };
    window.addEventListener('scroll', onScroll);
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <>
      {/* Scroll progress bar — top of page */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none"
        style={{ background: 'var(--surface)' }}>
        <div className="h-full transition-all duration-100"
          style={{
            width: `${scrollProgress * 100}%`,
            background: 'linear-gradient(to right, var(--accent), #38bdf8)',
            boxShadow: '0 0 8px rgba(34,211,238,0.6)',
          }} />
      </div>

      {/* Side dots navigator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3">
        {sections.map(({ id, label, num }) => {
          const isActive = active === id;
          return (
            <a key={id} href={`#${id}`} className="group flex items-center gap-3 no-underline">
              {/* Label — visible on hover */}
              <span
                className="font-mono text-[10px] tracking-widest uppercase transition-all duration-200 opacity-0 group-hover:opacity-100 whitespace-nowrap"
                style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                {num} {label}
              </span>
              {/* Dot */}
              <div
                className="transition-all duration-300"
                style={{
                  width:        isActive ? '24px' : '6px',
                  height:       '6px',
                  borderRadius: '999px',
                  background:   isActive ? 'var(--accent)' : 'var(--border)',
                  boxShadow:    isActive ? '0 0 10px rgba(34,211,238,0.5)' : 'none',
                }} />
            </a>
          );
        })}
      </div>
    </>
  );
};

export default SectionNavigator;
