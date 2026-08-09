import React, { useEffect, useRef } from 'react';
import { personalData } from '../../data/personal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { href: p => p.github,   icon: FaGithub,   label: 'GitHub',   color: 'var(--text-secondary)' },
  { href: p => p.linkedin, icon: FaLinkedin, label: 'LinkedIn', color: '#0ea5e9' },
  { href: p => p.fiverr,   icon: SiFiverr,   label: 'Fiverr',   color: 'var(--accent-green,#22c55e)' },
  { href: p => p.whatsapp, icon: FaWhatsapp, label: 'WhatsApp', color: '#22c55e' },
];

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-elem',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', toggleActions: 'play none none reverse' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="section-beam" />
      <section ref={sectionRef} id="contact" className="py-24 md:py-35 relative overflow-hidden">
        <div className="orb orb-cyan w-[450px] h-[450px] absolute left-1/2 bottom-0 -translate-x-1/2 pointer-events-none" style={{ opacity: 0.4 }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10">

          <div className="contact-elem text-center mb-16">
            <p className="section-label justify-center mb-5">Get In Touch</p>
            <h2 className="section-title text-4xl md:text-5xl mb-5">
              Let's <span className="text-gradient">Connect.</span>
            </h2>
            <p className="text-base max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Available for freelance work, full-time opportunities, and interesting projects.
              Feel free to reach out — I'll respond within 24 hours.
            </p>
          </div>

          {/* Cards */}
          <div className="contact-elem grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">

            {/* Email card */}
            <a href={`mailto:${personalData.email}`}
              className="group flex flex-col gap-5 p-5 rounded-[16px] no-underline transition-all duration-300 hover:-translate-y-2 card"
              style={{ background: 'var(--surface)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.25), 0 0 32px rgba(34,211,238,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div className="w-12 h-12 rounded-[12px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)' }}>
                <FaEnvelope size={22} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>Email</p>
                <p className="font-display font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>Say Hello</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{personalData.email}</p>
              </div>
            </a>

            {/* WhatsApp card */}
            <a href={personalData.whatsapp} target="_blank" rel="noopener noreferrer"
              className="group flex flex-col gap-5 p-5 rounded-[16px] no-underline transition-all duration-300 hover:-translate-y-2 card"
              style={{ background: 'var(--surface)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.35)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.25), 0 0 32px rgba(34,197,94,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div className="w-12 h-12 rounded-[12px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
                <FaWhatsapp size={22} style={{ color: '#22c55e' }} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: '#22c55e' }}>WhatsApp</p>
                <p className="font-display font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>Quick Chat</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>+92 313 5305649</p>
              </div>
            </a>
          </div>

          {/* Social row */}
          <div className="contact-elem flex items-center justify-center gap-5 flex-wrap mt-10">
            {socialLinks.map(({ href, icon: Icon, label, color }) => (
              <a key={label} href={href(personalData)} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-[12px] font-mono text-sm no-underline transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.2)`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <Icon size={16} /> {label}
              </a>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Contact;
