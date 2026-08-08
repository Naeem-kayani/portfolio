import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '../../data/personal';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';


gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background subtle parallax
      gsap.to('.hero-bg-glow', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text stagger reveal
      gsap.fromTo('.hero-text-elem',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );

      // Image subtle float
      gsap.to(imgRef.current, {
        y: -15,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden pt-28 pb-24 md:pt-36 md:pb-28">
      
      {/* ── BACKGROUND ELEMENTS ── */}
      {/* 1. Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1117] via-[#10151c] to-[#0d1117] -z-20" />
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      {/* 2. Left radial glow */}
      <div className="absolute top-1/2 -left-64 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none hero-bg-glow"
        style={{ background: 'radial-gradient(circle, rgba(88,166,255,0.07) 0%, transparent 60%)' }} />
      <div className="absolute -right-32 top-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(210,168,255,0.08) 0%, transparent 66%)' }} />

      {/* 4. Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0d1117, transparent)' }} />

      {/* ── CONTENT ── */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-12 items-center">
          <div className="max-w-2xl" ref={textRef}>

          {/* Available badge */}
          <div className="hero-text-elem inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-xs mb-8"
            style={{ background: 'rgba(126, 231, 135, 0.1)', border: '1px solid rgba(126, 231, 135, 0.2)' }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7ee787] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7ee787]"></span>
            </span>
            <span className="text-[#7ee787]">Available for Work</span>
          </div>

          <h1 className="hero-text-elem font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-4">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-3 to-accent">
              Muhammad Naeem
            </span>
          </h1>

          <h2 className="hero-text-elem font-mono text-lg sm:text-xl text-secondary mb-6">
            <span className="syntax-purple">const</span> <span className="syntax-blue">role</span> = <span className="syntax-green">"Full-Stack Software Engineer"</span>;
          </h2>

            <p className="hero-text-elem text-secondary text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
              Computer Software Engineering student at CUST. I design and build enterprise-grade web applications,
              AI-integrated products, and scalable backend systems across React, .NET, and FastAPI stacks.
          </p>

          <div className="hero-text-elem flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View Projects
            </a>
            <a href="#services" className="btn-secondary flex items-center gap-2 border border-[#30363d] rounded-lg px-6 py-3 text-sm text-secondary hover:text-primary transition-all no-underline">
              Services
            </a>
            <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer"
               className="btn-secondary flex items-center gap-2"
               style={{ borderColor: 'rgba(29, 191, 115, 0.5)', color: '#1dbf73' }}
               onMouseEnter={e => { e.currentTarget.style.background = 'rgba(29, 191, 115, 0.1)' }}
               onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
               >
              <SiFiverr size={16} /> Hire on Fiverr
            </a>

            <div className="flex items-center gap-3 ml-2">
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg text-secondary hover:text-primary bg-[#161b22] border border-[#30363d] hover:border-accent transition-colors">
                <FaGithub size={18} />
              </a>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg text-secondary hover:text-primary bg-[#161b22] border border-[#30363d] hover:border-accent transition-colors">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>

          <div className="relative justify-self-center w-full max-w-[520px]" ref={imgRef}>
            <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-[#58a6ff]/16 via-transparent to-[#d2a8ff]/14 blur-3xl" />
            <div className="absolute -inset-2 rounded-[36px] bg-[#0f1726] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]" />
            <div className="absolute inset-6 rounded-[28px] bg-gradient-to-br from-[#58a6ff]/12 via-transparent to-[#d2a8ff]/10 blur-2xl" />
            <div className="relative rounded-[32px] p-3 surface-panel shadow-2xl shadow-black/40">
              <div className="relative overflow-hidden rounded-[28px] bg-[#101827] border border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(88,166,255,0.18),transparent_45%),radial-gradient(circle_at_50%_110%,rgba(210,168,255,0.14),transparent_40%),linear-gradient(180deg,rgba(16,24,39,0.15),rgba(13,17,23,0.75))]" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#58a6ff]/10 to-transparent pointer-events-none" />
                <img
                  src="/profile_full.png"
                  alt="Portrait of Muhammad Naeem Kayani"
                  className="relative z-10 w-full aspect-[4/5] object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/85 to-transparent pointer-events-none" />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-[#0d1117]/70 px-4 py-3 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent mb-1">Portrait frame</p>
                  <p className="text-sm text-secondary">Theme-colored separation with controlled contrast and no face alteration.</p>
                </div>
              </div>

              <div className="absolute -left-4 top-8 hidden sm:block px-4 py-2 rounded-2xl surface-panel text-xs font-mono text-secondary shadow-lg">
                Professional snapshot
              </div>
              <div className="absolute -right-4 bottom-10 hidden sm:block px-4 py-2 rounded-2xl surface-panel text-xs font-mono text-secondary shadow-lg">
                Real face, no filters
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="surface-panel rounded-2xl p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted mb-2">Focus</p>
                <p className="text-sm text-primary">Web apps, APIs, and AI-assisted workflows</p>
              </div>
              <div className="surface-panel rounded-2xl p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted mb-2">Available</p>
                <p className="text-sm text-primary">Freelance and project-based work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
