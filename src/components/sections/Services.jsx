import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaStar, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { HiArrowRight } from 'react-icons/hi';
import { personalData } from '../../data/personal';

gsap.registerPlugin(ScrollTrigger);

/* ── DATA ─────────────────────────────────────────────────────── */
const serviceCards = [
  {
    id: '01',
    title: 'Full-Stack Web Development',
    tagline: 'End-to-end product delivery',
    description:
      'Complete product builds across React, .NET Core, FastAPI, Node.js and databases — from architecture to deployment.',
    image: '/service_fullstack.jpg',
    color: '#58a6ff',
    tags: ['React', 'Node.js', 'ASP.NET', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: '02',
    title: 'AI-Integrated Applications',
    tagline: 'Intelligent features, real results',
    description:
      'Practical AI workflows for medical, analytics, and operations — using Python, OpenCV, TensorFlow and LLM APIs.',
    image: '/service_ai.jpg',
    color: '#d2a8ff',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'LLM APIs', 'NLP'],
  },
  {
    id: '03',
    title: 'WordPress & Freelance Sites',
    tagline: 'Premium freelance delivery',
    description:
      'Custom WordPress sites, Avada and Elementor builds for businesses, photographers, and marketing teams.',
    image: '/service_wordpress.jpg',
    color: '#7ee787',
    tags: ['WordPress', 'Avada', 'Elementor', 'Custom Themes'],
  },
];

const processSteps = [
  { num: '01', label: 'Discover', desc: 'Understand goals, scope, and constraints' },
  { num: '02', label: 'Plan', desc: 'Architecture, milestones, and tech selection' },
  { num: '03', label: 'Build', desc: 'Clean code, tested, production-ready' },
  { num: '04', label: 'Deploy', desc: 'Delivered on time with full handover' },
];

const reviews = [
  {
    name: 'rosspwilson',
    country: '🇬🇧 United Kingdom',
    text: 'Delivered a highly professional website with a polished workflow and premium presentation.',
    project: 'Wilson Studios Photography',
  },
  {
    name: 'ewithers82',
    country: '🇺🇸 United States',
    text: 'Built my MVP concept and brought it to life — exactly what I envisioned. Production-ready.',
    project: 'MVP Web Application',
  },
  {
    name: 'jessyd',
    country: '🇨🇦 Canada',
    text: 'Fixed complex backend bugs and improved the frontend UI — great communicator.',
    project: 'Bug Fixes & UI Improvements',
  },
];

/* ── COMPONENT ─────────────────────────────────────────────────── */
const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo('.srv-heading',
        { opacity: 0, y: 50, filter: 'blur(6px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.srv-heading', start: 'top 88%', toggleActions: 'play none none reverse' }
        }
      );
      // Service cards stagger
      gsap.fromTo('.srv-card',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.srv-cards-grid', start: 'top 82%', toggleActions: 'play none none reverse' }
        }
      );
      // Process steps
      gsap.fromTo('.process-step',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.process-section', start: 'top 85%', toggleActions: 'play none none reverse' }
        }
      );
      // Reviews
      gsap.fromTo('.review-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.reviews-section', start: 'top 84%', toggleActions: 'play none none reverse' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section ref={sectionRef} id="services" className="py-28 md:py-36 relative overflow-hidden">

        {/* Ambient orbs */}
        <div className="orb orb-blue w-[600px] h-[600px] absolute -right-48 top-20 pointer-events-none" style={{ opacity: 0.45 }} />
        <div className="orb orb-purple w-[400px] h-[400px] absolute -left-32 bottom-32 pointer-events-none" style={{ opacity: 0.4 }} />
        <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* ── SECTION HEADER ──────────────────────────────────────── */}
          <div className="srv-heading text-center mb-20">
            <p className="section-label justify-center mb-5">What I Do</p>
            <h2 className="section-title text-4xl md:text-6xl mb-5">
              Services <span className="text-gradient">&amp; Expertise.</span>
            </h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
              End-to-end digital product delivery — from concept to production. Available for freelance, contract, and project-based work.
            </p>

            {/* Fiverr badge */}
            <div className="flex items-center justify-center gap-5 mt-10 flex-wrap">
              <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-sm no-underline transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'rgba(29,191,115,0.1)', border: '1px solid rgba(29,191,115,0.3)', color: '#1dbf73' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 24px rgba(29,191,115,0.25)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                <SiFiverr size={16} />
                View Fiverr Profile
                <span className="flex items-center gap-1 text-yellow-400 text-xs ml-1">
                  <FaStar size={10} /> 5.0
                </span>
              </a>
              <a href={`https://wa.me/923135305649?text=Hi%20Naeem%2C%20I%20want%20to%20discuss%20a%20project.`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-sm no-underline transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', color: '#e6edf3' }}>
                <FaWhatsapp size={16} className="text-[#25d366]" />
                WhatsApp Me
              </a>
            </div>
          </div>

          {/* ── SERVICE CARDS GRID ──────────────────────────────────── */}
          <div className="srv-cards-grid grid md:grid-cols-3 gap-5 mb-20">
            {serviceCards.map((svc) => (
              <div
                key={svc.id}
                className="srv-card group relative rounded-2xl overflow-hidden cursor-default transition-all duration-400 hover:-translate-y-3 card"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${svc.color}40`;
                  e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${svc.color}15`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Service image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ filter: 'brightness(0.75) saturate(1.1)' }}
                  />
                  {/* overlay gradient on image */}
                  <div className="absolute inset-0"
                    style={{ background: `linear-gradient(to bottom, transparent 40%, var(--surface) 100%)` }} />
                  {/* Number badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-bold"
                    style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}40`, color: svc.color }}>
                    {svc.id}
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 pt-5">
                  <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: svc.color }}>
                    {svc.tagline}
                  </p>
                  <h3 className="font-display font-bold text-xl text-primary mb-3 leading-tight">
                    {svc.title}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-5">
                    {svc.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {svc.tags.map(tag => (
                      <span key={tag} className="font-mono text-xs px-2.5 py-1 rounded-full"
                        style={{ background: `${svc.color}10`, border: `1px solid ${svc.color}25`, color: svc.color }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── PROCESS + STATS ROW ─────────────────────────────────── */}
          <div className="process-section grid md:grid-cols-2 gap-5 mb-20">

            {/* Process steps */}
            <div className="rounded-2xl p-5 card"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', backdropFilter: 'blur(16px)' }}>
              <p className="section-label mb-2">Workflow</p>
              <h3 className="font-display font-bold text-2xl text-primary mb-10">How I Work</h3>
              <div className="space-y-5">
                {processSteps.map((step, i) => (
                  <div key={step.num} className="process-step flex items-start gap-5 group">
                    {/* Connector */}
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                        style={{ background: 'rgba(88,166,255,0.1)', border: '1px solid rgba(88,166,255,0.25)', color: '#58a6ff' }}>
                        {step.num}
                      </div>
                      {i < processSteps.length - 1 && (
                        <div className="w-px h-5 mt-1" style={{ background: 'linear-gradient(to bottom, rgba(88,166,255,0.3), transparent)' }} />
                      )}
                    </div>
                    <div className="pt-1.5">
                      <p className="font-display font-semibold text-primary text-base">{step.label}</p>
                      <p className="text-muted text-sm mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats + CTA */}
            <div className="flex flex-col gap-5">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-5">
                {[
                  { val: '5.0★', label: 'Fiverr Rating', color: '#f59e0b' },
                  { val: '4+', label: 'Projects Shipped', color: '#58a6ff' },
                  { val: '3+', label: 'Happy Clients', color: '#7ee787' },
                  { val: '5+', label: 'Tech Stacks', color: '#d2a8ff' },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 card"
                    style={{ background: 'var(--surface)', border: `1px solid ${s.color}40`, backdropFilter: 'blur(12px)' }}>
                    <p className="font-display font-bold text-3xl mb-1" style={{ color: s.color }}>{s.val}</p>
                    <p className="font-mono text-muted text-xs tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* CTA card */}
              <div className="flex-1 rounded-2xl p-5 flex flex-col justify-between"
                style={{ background: 'linear-gradient(135deg, rgba(88,166,255,0.1) 0%, rgba(210,168,255,0.08) 100%)', border: '1px solid rgba(88,166,255,0.2)', backdropFilter: 'blur(16px)' }}>
                <div>
                  <p className="font-mono text-xs text-[#58a6ff] uppercase tracking-widest mb-3">Have a project?</p>
                  <h3 className="font-display font-bold text-2xl text-primary mb-3">Let's build something great together.</h3>
                  <p className="text-secondary text-sm leading-relaxed">Available for freelance delivery, custom product builds, and contract work.</p>
                </div>
                <div className="flex flex-wrap gap-5 mt-5">
                  <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs">
                    <SiFiverr /> Hire on Fiverr
                  </a>
                  <a href="#contact" className="btn-outline text-xs">
                    Contact Me <HiArrowRight />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── CLIENT REVIEWS ─────────────────────────────────────── */}
          <div className="reviews-section">
            <div className="flex items-center justify-between mb-10 flex-wrap gap-5">
              <div>
                <p className="section-label mb-5">Social Proof</p>
                <h3 className="font-display font-bold text-3xl text-primary">Client Reviews</h3>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ background: 'rgba(29,191,115,0.1)', border: '1px solid rgba(29,191,115,0.25)' }}>
                <SiFiverr className="text-[#1dbf73]" />
                <span className="font-mono text-xs text-[#7ee787]">Verified Fiverr Reviews</span>
                <span className="flex">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={10} className="text-yellow-400" />)}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {reviews.map((r, i) => (
                <div key={i} className="review-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 card"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', backdropFilter: 'blur(12px)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(88,166,255,0.4)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => <FaStar key={j} size={14} className="text-yellow-400" />)}
                  </div>
                  {/* Quote */}
                  <p className="text-secondary text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
                  {/* Client */}
                  <div className="flex items-center justify-between pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                    <div>
                      <p className="font-mono text-xs text-primary font-semibold">@{r.name}</p>
                      <p className="font-mono text-xs text-muted mt-0.5">{r.country}</p>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-full"
                      style={{ background: 'rgba(126,231,135,0.08)', border: '1px solid rgba(126,231,135,0.2)', color: '#7ee787' }}>
                      {r.project.split(' ').slice(0, 2).join(' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;
