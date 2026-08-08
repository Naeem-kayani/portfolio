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
  const [active, setActive] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const scrollMax = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      setScrollProgress(window.scrollY / scrollMax);
    };
    window.addEventListener('scroll', onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none">
        <div
          className="h-full transition-all duration-100"
          style={{
            width: `${scrollProgress * 100}%`,
            background: 'linear-gradient(to right, #58a6ff, #d2a8ff)',
            boxShadow: '0 0 8px rgba(88,166,255,0.6)',
          }}
        />
      </div>

      {/* Section Navigator (right side) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3">
        {sections.map(({ id, label, num }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className="group flex items-center gap-3 no-underline"
            >
              {/* Label */}
              <span
                className="font-mono text-[10px] tracking-widest uppercase transition-all duration-200 opacity-0 group-hover:opacity-100"
                style={{ color: isActive ? '#58a6ff' : '#8b949e' }}
              >
                {num} {label}
              </span>

              {/* Dot */}
              <div
                className="relative flex items-center justify-center transition-all duration-300"
                style={{
                  width: isActive ? '24px' : '6px',
                  height: isActive ? '6px' : '6px',
                  borderRadius: '999px',
                  background: isActive
                    ? 'linear-gradient(to right, #58a6ff, #d2a8ff)'
                    : '#30363d',
                  boxShadow: isActive ? '0 0 12px rgba(88,166,255,0.5)' : 'none',
                }}
              />
            </a>
          );
        })}
      </div>
    </>
  );
};

export default SectionNavigator;
