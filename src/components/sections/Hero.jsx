import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '../../data/personal';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

/* ─── Background portrait slider ──────────────────────────────────── */
const BG_SLIDES   = ['/profile_full.png', '/profile.jpg', '/profile.png'];
const INTERVAL_MS = 4500;
const FLIP_MS     = 850;

const HeroBgSlider = () => {
  const [current,  setCurrent]  = useState(0);
  const [flipping, setFlipping] = useState(false);
  const timerRef = useRef(null);

  const advance = (cur) => {
    setFlipping(true);
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % BG_SLIDES.length);
      setFlipping(false);
    }, FLIP_MS / 2);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => advance(current), INTERVAL_MS);
    return () => clearInterval(timerRef.current);
  }, [current]);

  return (
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0,
      overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
    }}>
      {/* 3-D flipping image */}
      <div style={{ position: 'absolute', inset: 0, perspective: '1400px', zIndex: 1 }}>
        <div style={{
          width: '100%', height: '100%',
          transformStyle: 'preserve-3d',
          transition: `transform ${FLIP_MS}ms cubic-bezier(0.45,0.05,0.55,0.95)`,
          transform: flipping ? 'rotateY(-90deg) scale(1.04)' : 'rotateY(0deg) scale(1)',
        }}>
          <img
            src={BG_SLIDES[current]}
            alt=""
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center top',
              display: 'block',
              /* Keep face natural, highly visible */
              opacity: 0.85,
              filter: 'grayscale(0)',
              userSelect: 'none',
            }}
          />
        </div>
      </div>

      {/* Dark overlay — makes text always readable */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'var(--bg)',
        opacity: 0.4,
      }} />

      {/* Radial vignette — blends edges into bg */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 3,
        background:
          'radial-gradient(ellipse 75% 85% at 50% 40%, transparent 20%, var(--bg) 100%)',
      }} />
    </div>
  );
};

/* ─── Hero Section ─────────────────────────────────────────────────── */
const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text stagger reveal
      gsap.fromTo('.hero-text-elem',
        { opacity: 0, y: 40, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, stagger: 0.13, ease: 'power3.out', delay: 0.3 }
      );
      // Parallax orbs
      gsap.to('.hero-orb-a', {
        yPercent: 30, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 }
      });
      gsap.to('.hero-orb-b', {
        yPercent: -20, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.5 }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-36 pb-24 md:pt-48 md:pb-32">

      {/* ── Background slider (low opacity portraits) ─────────────── */}
      <HeroBgSlider />

      {/* ── Static bg base ──────────────────────────────────────── */}
      <div className="absolute inset-0 -z-20" style={{ background: 'var(--bg)' }} />
      <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none -z-10" />

      {/* Orbs */}
      <div className="hero-orb-a orb orb-cyan  w-[650px] h-[650px] -left-48 top-1/3 -translate-y-1/2" style={{ zIndex: 1 }} />
      <div className="hero-orb-b orb orb-blue  w-[480px] h-[480px] -right-32 top-10" style={{ zIndex: 1 }} />
      <div className="orb orb-purple w-[280px] h-[280px] right-1/3 bottom-10" style={{ opacity: 0.5, zIndex: 1 }} />

      {/* Particles */}
      <div className="particle particle-1 w-1.5 h-1.5 top-1/4 left-1/4" style={{ background: '#22d3ee', opacity: 0.5, zIndex: 1 }} />
      <div className="particle particle-2 w-1   h-1   top-2/3 left-1/3" style={{ background: '#22d3ee', opacity: 0.35, zIndex: 1 }} />
      <div className="particle particle-3 w-2   h-2   top-1/3 right-1/4" style={{ background: '#22c55e', opacity: 0.3, zIndex: 1 }} />
      <div className="particle particle-4 w-1   h-1   bottom-1/4 right-1/3" style={{ background: '#22d3ee', opacity: 0.4, zIndex: 1 }} />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--bg) 0%, transparent 100%)', zIndex: 2 }} />

      {/* ── Content — full width, centred ────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 w-full relative" style={{ zIndex: 10 }}>

        {/* Available badge */}
        <div className="hero-text-elem inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs mb-8"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.28)' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
          </span>
          <span style={{ color: '#22c55e' }}>Available for Work</span>
        </div>

        {/* Main heading */}
        <h1 className="hero-text-elem font-display font-black text-5xl sm:text-6xl lg:text-8xl tracking-tight mb-5 leading-[1.02]"
          style={{ color: 'var(--text-primary)' }}>
          Hi, I'm <br />
          <span className="text-gradient">Muhammad Naeem</span>
        </h1>

        {/* Role line */}
        <h2 className="hero-text-elem font-mono text-lg sm:text-xl mb-6" style={{ color: 'var(--text-secondary)' }}>
          <span style={{ color: '#94a3b8' }}>const</span>{' '}
          <span style={{ color: 'var(--accent)' }}>role</span>{' = '}
          <span style={{ color: '#22c55e' }}>"Full-Stack Software Engineer"</span>;
        </h2>

        {/* Bio */}
        <p className="hero-text-elem text-base sm:text-lg leading-relaxed mb-10 max-w-2xl"
          style={{ color: 'var(--text-secondary)' }}>
          Computer Software Engineering student at CUST. I design and build enterprise-grade web
          applications, AI-integrated products, and scalable backend systems across React, .NET, and FastAPI.
        </p>

        {/* CTA buttons */}
        <div className="hero-text-elem flex flex-wrap items-center gap-4 mb-10">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#services" className="btn-secondary">Services</a>
          <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[16px] font-mono text-sm no-underline transition-all duration-200 hover:-translate-y-1"
            style={{ border: '1px solid rgba(34,197,94,0.4)', color: '#22c55e', background: 'rgba(34,197,94,0.07)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.15)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(34,197,94,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(34,197,94,0.07)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <SiFiverr size={16} /> Hire on Fiverr
          </a>
          <div className="flex items-center gap-3">
            <a href={personalData.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-[12px] transition-all duration-200 hover:-translate-y-1"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(34,211,238,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <FaGithub size={18} />
            </a>
            <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-[12px] transition-all duration-200 hover:-translate-y-1"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(34,211,238,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="hero-text-elem flex flex-wrap gap-10 pt-8"
          style={{ borderTop: '1px solid var(--border)' }}>
          {(personalData.stats || []).slice(0, 4).map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display font-bold text-[2.4rem] leading-none mb-1"
                style={{ color: 'var(--accent)' }}>{s.value}</p>
              <p className="font-mono text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;
