import React, { useEffect, useRef } from 'react';
import { personalData } from '../../data/personal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RiRocketLine, RiBrainLine, RiStackLine } from 'react-icons/ri';
import { HiLightningBolt } from 'react-icons/hi';
import { MdOutlineSchool, MdOutlineLocationOn } from 'react-icons/md';
import AboutBgSlider from '../ui/AboutBgSlider';

gsap.registerPlugin(ScrollTrigger);

const qualities = [
  { Icon: HiLightningBolt, title: 'Performance First', text: 'Clean code, optimized queries, sub-second loads.', backText: 'React 19, Vite, lazy-loading, code splitting & lighthouse 95+ scores.', color: '#f59e0b' },
  { Icon: RiRocketLine,    title: 'Shipping Mindset',  text: 'From prototype to production — fast.',            backText: 'CI/CD ready, modular architecture, MVP in days not months.', color: '#22d3ee' },
  { Icon: RiBrainLine,     title: 'AI Enthusiast',     text: 'LLM APIs, ML models, AI-driven UX.',             backText: 'Python · FastAPI · TensorFlow · OpenCV · OpenAI APIs.', color: '#8b5cf6' },
  { Icon: RiStackLine,     title: 'Clean Architecture', text: 'SOLID, layered, maintainable systems.',          backText: 'Clean Architecture · Domain-Driven Design · CQRS patterns.', color: '#22c55e' },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading — 3D rotateX reveal
      gsap.fromTo('.about-heading',
        { opacity: 0, rotationX: 30, y: 60, transformOrigin: 'top center' },
        { opacity: 1, rotationX: 0, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.about-heading', start: 'top 88%', toggleActions: 'play none none reverse' } }
      );

      // Quality cards — 3D flip in from bottom (staggered)
      const flipTl = gsap.timeline({
        scrollTrigger: { trigger: '.quality-grid', start: 'top 82%', toggleActions: 'play none none reverse' }
      });
      flipTl.fromTo('.quality-card-wrap',
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      )
      .fromTo('.quality-card-wrap .flip-inner',
        { rotationY: -180 },
        { rotationY: 0, duration: 1.4, stagger: 0.15, ease: 'power3.out' },
        "<0.2"
      );

      // Stats — count-up stagger
      gsap.fromTo('.stat-item',
        { opacity: 0, y: 40, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.stats-row', start: 'top 85%', toggleActions: 'play none none reverse' } }
      );

      // Education — slide from left
      gsap.fromTo('.edu-card',
        { opacity: 0, x: -80, rotationY: 10 },
        { opacity: 1, x: 0, rotationY: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.edu-card', start: 'top 88%', toggleActions: 'play none none reverse' } }
      );

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="section-beam" />
      <section ref={sectionRef} id="about" className="py-24 md:py-32 relative overflow-hidden">
        {/* ── Background portrait slider ─────────────────────────── */}
        <AboutBgSlider />
        <div className="orb orb-purple w-[500px] h-[500px] absolute -right-48 top-1/4 pointer-events-none" style={{ opacity: 0.6 }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10">

          {/* ── Header ───────────────────────────────────────── */}
          <div className="about-heading mb-16">
            <p className="section-label mb-5">About Me</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <h2 className="section-title text-4xl md:text-5xl">
                Crafting Digital<br />
                <span className="text-gradient">Experiences.</span>
              </h2>
              <p className="leading-relaxed max-w-lg lg:text-right text-sm md:text-base"
                style={{ color: 'var(--text-secondary)' }}>
                {personalData.about}
              </p>
            </div>
          </div>

          {/* ── 3D FLIP QUALITY CARDS ────────────────────────── */}
          <div className="quality-grid grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-16" style={{ perspective: '1200px' }}>
            {qualities.map(({ Icon, title, text, backText, color }, i) => (
              <div key={i} className="quality-card-wrap flip-card h-64" style={{ perspective: '800px' }}
                onClick={(e) => {
                  const inner = e.currentTarget.querySelector('.flip-inner');
                  const isFlipped = inner.dataset.flipped === 'true';
                  if (isFlipped) {
                    gsap.to(inner, { rotationY: 0, duration: 1.0, ease: 'power3.out', overwrite: 'auto' });
                    inner.dataset.flipped = 'false';
                  } else {
                    gsap.to(inner, { rotationY: 180, duration: 1.0, ease: 'power3.out', overwrite: 'auto' });
                    inner.dataset.flipped = 'true';
                  }
                }}
              >
                <div className="flip-inner">
                  {/* FRONT */}
                  <div className="flip-front flex flex-col justify-between p-5 cursor-pointer tilt-card card"
                    style={{ background: 'var(--surface)' }}>
                    {/* Corner glow */}
                    <div className="absolute top-0 right-0 w-20 h-20 rounded-bl-[60%] rounded-tr-[16px] opacity-20 pointer-events-none"
                      style={{ background: color }} />
                    <div className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                      style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                      <Icon size={20} style={{ color }} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-sm mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{text}</p>
                    </div>
                    {/* Flip hint */}
                    <div className="absolute bottom-3 right-4 font-mono text-[9px] opacity-40" style={{ color }}>
                      click →
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="flip-back flex flex-col items-center justify-center p-5 text-center card cursor-pointer"
                    style={{ background: `linear-gradient(135deg, ${color}18 0%, ${color}06 100%)`, borderColor: `${color}30` }}>
                    <Icon size={32} style={{ color, marginBottom: '0.75rem' }} />
                    <h3 className="font-display font-semibold text-sm mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                    <p className="font-mono text-xs leading-relaxed" style={{ color }}>{backText}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── STATS ROW ────────────────────────────────────── */}
          <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
            {personalData.stats.map((s, i) => (
              <div key={i}
                className="stat-item tilt-card rounded-[16px] p-5 text-center cursor-default transition-all duration-300 card"
                style={{ background: 'var(--surface)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb,34,211,238),0.4)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.2), 0 0 40px rgba(var(--accent-rgb,34,211,238),0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <p className="font-display font-black text-[2.8rem] leading-none mb-2"
                  style={{ color: 'var(--accent)' }}>{s.value}</p>
                <p className="font-mono text-xs uppercase tracking-widest"
                  style={{ color: 'var(--text-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* ── EDUCATION ────────────────────────────────────── */}
          <div className="edu-card tilt-card rounded-[16px] p-5 relative overflow-hidden card"
            style={{ background: 'var(--surface)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(var(--accent-rgb,34,211,238),0.35)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-[16px]" style={{ background: 'var(--accent)' }} />
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(var(--accent-rgb,34,211,238),0.05) 0%, transparent 70%)' }} />

            <div className="flex flex-col md:flex-row md:items-start gap-6 pl-4">
              <div className="w-14 h-14 rounded-[14px] flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(var(--accent-rgb,34,211,238),0.08)', border: '1px solid rgba(var(--accent-rgb,34,211,238),0.18)' }}>
                <MdOutlineSchool size={28} style={{ color: 'var(--accent)' }} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div>
                    <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--accent)' }}>Education</p>
                    <h3 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>{personalData.university}</h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{personalData.degree}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="font-mono text-xs px-3 py-1 rounded-full inline-block"
                      style={{ background: 'rgba(var(--accent-rgb,34,211,238),0.08)', border: '1px solid rgba(var(--accent-rgb,34,211,238),0.22)', color: 'var(--accent)' }}>
                      CGPA {personalData.cgpa}
                    </span>
                    <div className="flex items-center gap-1.5 mt-2 justify-end text-xs" style={{ color: 'var(--text-muted)' }}>
                      <MdOutlineLocationOn size={12} />
                      <span className="font-mono">{personalData.location_display}</span>
                    </div>
                    <p className="font-mono text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{personalData.education_period}</p>
                  </div>
                </div>
                <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Relevant Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {personalData.coursework.map((c, i) => <span key={i} className="tag cursor-default">{c}</span>)}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default About;
