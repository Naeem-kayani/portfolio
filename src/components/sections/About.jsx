import React, { useEffect, useRef } from 'react';
import { personalData } from '../../data/personal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  HiLightningBolt, 
  HiCube, 
  HiAcademicCap, 
  HiCode 
} from 'react-icons/hi';
import { 
  RiRocketLine, 
  RiBrainLine,
  RiStackLine,
  RiBuilding2Line
} from 'react-icons/ri';
import { MdOutlineSchool, MdOutlineLocationOn } from 'react-icons/md';

gsap.registerPlugin(ScrollTrigger);

const qualities = [
  {
    Icon: HiLightningBolt,
    title: 'Performance First',
    text: 'Clean code, optimized queries, sub-second loads. Speed is a feature.',
    color: '#f59e0b',
  },
  {
    Icon: RiRocketLine,
    title: 'Shipping Mindset',
    text: 'I move fast with quality. Iterating quickly from prototype to production.',
    color: '#00e5ff',
  },
  {
    Icon: RiBrainLine,
    title: 'AI Enthusiast',
    text: 'Integrating intelligent features using Python, FastAPI, and ML models.',
    color: '#a78bfa',
  },
  {
    Icon: RiStackLine,
    title: 'Clean Architecture',
    text: 'SOLID principles, layered design, maintainable and scalable codebases.',
    color: '#34d399',
  },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-left',
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
      gsap.fromTo('.quality-card',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.quality-grid', start: 'top 80%' } }
      );
      gsap.fromTo('.edu-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.edu-card', start: 'top 85%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-28 md:py-36 relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* ─── Section header ─── */}
        <div className="about-left mb-16">
          <p className="section-label mb-4">About Me</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="section-title text-4xl md:text-5xl">
              Crafting Digital<br />
              <span style={{ background: 'linear-gradient(135deg, #ffffff 0%, #00e5ff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Experiences.
              </span>
            </h2>
            <p className="text-muted-light leading-relaxed max-w-xl lg:text-right text-sm md:text-base">
              {personalData.about}
            </p>
          </div>
        </div>

        {/* ─── Qualities Grid ─── */}
        <div className="quality-grid grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-16">
          {qualities.map(({ Icon, title, text, color }, i) => (
            <div
              key={i}
              className="quality-card group relative p-6 rounded-2xl cursor-default transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'rgba(12,20,38,0.5)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 30%, ${color}10 0%, transparent 70%)`, border: `1px solid ${color}25` }} />

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}12`, border: `1px solid ${color}20` }}
              >
                <Icon size={22} style={{ color }} />
              </div>

              <h3 className="font-display font-semibold text-primary text-[15px] mb-2">{title}</h3>
              <p className="font-body text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* ─── Stats row ─── */}
        <div className="about-left grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {personalData.stats.map((s, i) => (
            <div key={i} className="rounded-2xl p-5 text-center"
              style={{ background: 'rgba(12,20,38,0.5)', border: '1px solid rgba(0,229,255,0.08)' }}>
              <p className="font-display font-bold text-3xl text-accent mb-1">{s.value}</p>
              <p className="font-mono text-muted text-xs tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ─── Education Card ─── */}
        <div
          className="edu-card rounded-2xl p-7 relative overflow-hidden"
          style={{ background: 'rgba(12,20,38,0.5)', border: '1px solid rgba(0,229,255,0.1)' }}
        >
          {/* Decorative glow stripe on left */}
          <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
            style={{ background: 'linear-gradient(to bottom, #00e5ff, rgba(0,229,255,0.1))' }} />

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.15)' }}>
              <MdOutlineSchool size={28} className="text-accent" />
            </div>

            {/* Details */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <p className="font-mono text-accent text-xs tracking-widest uppercase mb-1">Education</p>
                  <h3 className="font-display font-bold text-primary text-xl">{personalData.university}</h3>
                  <p className="text-muted-light text-sm mt-0.5">{personalData.degree}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="font-mono text-accent text-xs" style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.2)', padding: '4px 12px', borderRadius: '999px', display: 'inline-block' }}>
                    CGPA {personalData.cgpa}
                  </span>
                  <div className="flex items-center gap-1.5 mt-2 justify-end text-muted text-xs">
                    <MdOutlineLocationOn size={12} />
                    <span className="font-mono">{personalData.location_display}</span>
                  </div>
                  <p className="font-mono text-muted text-xs mt-1">{personalData.education_period}</p>
                </div>
              </div>

              {/* Coursework tags */}
              <div>
                <p className="font-mono text-muted text-xs uppercase tracking-widest mb-3">Relevant Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {personalData.coursework.map((c, i) => (
                    <span key={i} className="font-mono text-xs px-3 py-1 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8' }}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
