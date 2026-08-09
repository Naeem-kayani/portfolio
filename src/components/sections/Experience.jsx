import React, { useEffect, useRef } from 'react';
import { experience } from '../../data/experience';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiLocationMarker, HiCalendar, HiOfficeBuilding } from 'react-icons/hi';
import { RiCodeSSlashLine } from 'react-icons/ri';

gsap.registerPlugin(ScrollTrigger);

const expData = [
  {
    id: 0,
    role: 'Freelance Full Stack Developer',
    company: 'Fiverr',
    type: 'Remote · Freelance',
    period: '2025 – Present',
    location: 'Global',
    status: 'current',
    color: '#1dbf73',
    description: 'Delivering end-to-end web applications and MVPs for global clients. Specializing in SaaS development, e-commerce, and modern web solutions.',
    highlights: [
      'Successfully delivered complex projects like Wilson Studios Photography & MTS Logistics',
      'Building MERN, React, and Django web applications',
      'Developing SaaS MVPs with Vibe Coding and Bubble.io',
      'Designing and developing premium Avada WordPress websites',
    ],
    tech: ['React.js', 'MERN Stack', 'Django', 'WordPress', 'SaaS', 'Bubble.io'],
  },
  {
    id: 1,
    role: 'Full Stack Developer Intern',
    company: 'DevXcel',
    type: 'On-site · Paid',
    period: 'Aug 2026 – Present',
    location: 'On-site',
    status: 'completed',
    color: '#58a6ff',
    description: 'Building and shipping production-ready full-stack features in a professional on-site environment. Working daily on React frontends, backend APIs, and database integrations from 10 AM to 7 PM.',
    highlights: [
      'Developing full-stack features with React + Node.js',
      'Collaborating in an agile team on real client projects',
      'Writing clean, reviewed, production-grade code',
      'Participating in planning, standups, and sprints',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git'],
  },
  {
    id: 2,
    role: 'Full Stack Developer Intern',
    company: 'Yumaj Enterprises',
    type: 'Remote',
    period: 'July 2026 – Aug 2026',
    location: 'Remote',
    status: 'completed',
    color: '#7ee787',
    description: 'Contributed remotely to web development initiatives. Built and maintained web applications while collaborating asynchronously with the engineering team.',
    highlights: [
      'Remote collaboration with cross-functional team',
      'Built and maintained web application features',
      'Improved front-end UI/UX on existing products',
      'Wrote reusable React components and API integrations',
    ],
    tech: ['React.js', 'Web Development', 'Frontend', 'REST APIs'],
  },
];

const ExperienceCard = ({ exp, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: index * 0.15,
          scrollTrigger: { trigger: cardRef.current, start: 'top 82%' },
        }
      );
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div ref={cardRef} className="relative group">
      {/* Timeline connector */}
      {index < expData.length - 1 && (
        <div className="absolute left-5 top-14 bottom-0 w-px"
          style={{ background: `linear-gradient(to bottom, ${exp.color}60, transparent)`, transform: 'translateX(-50%)' }} />
      )}

      <div className="flex gap-5">
        {/* Timeline dot */}
        <div className="flex-shrink-0 pt-1">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
            style={{
              background: `${exp.color}10`,
              border: `2px solid ${exp.color}40`,
              boxShadow: exp.status === 'current' ? `0 0 20px ${exp.color}30` : 'none',
            }}
          >
            <RiCodeSSlashLine size={16} style={{ color: exp.color }} />
          </div>
        </div>

        {/* Card content */}
        <div
          className="flex-1 rounded-xl p-5 mb-10 transition-all duration-300 group-hover:-translate-y-1 card"
          style={{
            background: 'var(--surface)',
            border: `1px solid var(--border)`,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${exp.color}40`; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 mb-5">
            <div>
              {/* Status badge */}
              {exp.status === 'current' && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[10px] mb-2"
                  style={{ background: 'rgba(126,231,135,0.1)', border: '1px solid rgba(126,231,135,0.25)', color: '#7ee787' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-2 animate-pulse" />
                  Currently Here
                </div>
              )}
              <h3 className="font-display font-bold text-primary text-xl">{exp.role}</h3>
              <div className="flex items-center gap-2 mt-1">
                <HiOfficeBuilding size={13} style={{ color: exp.color }} />
                <span className="font-mono text-sm" style={{ color: exp.color }}>{exp.company}</span>
              </div>
            </div>
            <div className="flex-shrink-0 text-right">
              <div className="flex items-center gap-1.5 justify-end mb-1 text-secondary text-xs font-mono">
                <HiCalendar size={11} />
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-1.5 justify-end text-secondary text-xs font-mono">
                <HiLocationMarker size={11} />
                <span>{exp.location}</span>
              </div>
              <div className="mt-2 font-mono text-xs px-2.5 py-0.5 rounded"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                {exp.type}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-secondary text-sm leading-relaxed mb-5">{exp.description}</p>

          {/* Highlights */}
          <ul className="space-y-2 mb-5">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-secondary">
                <span className="font-mono text-[10px] mt-0.5 flex-shrink-0 px-1 rounded"
                  style={{ background: `${exp.color}10`, color: exp.color, border: `1px solid ${exp.color}20` }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((t, i) => (
              <span key={i} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);


  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section ref={sectionRef} id="experience" className="py-28 md:py-35 relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb orb-purple w-[500px] h-[500px] absolute -left-32 top-1/3 pointer-events-none" style={{ opacity: 0.5 }} />

      {/* Dot grid accent */}
      <div className="absolute right-0 inset-y-0 w-1/3 dot-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[360px_1fr] gap-10 lg:gap-20">

          {/* ─── LEFT: Section info ─── */}
          <div className="exp-header">
            <p className="section-label mb-5">Work Experience</p>
            <h2 className="section-title text-4xl md:text-5xl mb-5">
              Career<br />
              <span className="text-gradient">Timeline.</span>
            </h2>
            <p className="text-secondary leading-relaxed text-sm mb-10 max-w-xs">
              Real-world engineering experience — building production features in agile on-site and remote environments from day one.
            </p>

            {/* Summary card */}
            <div className="rounded-xl p-5 card" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-5">// quick stats</p>
              <div className="space-y-3">
                {[
                  { label: 'Freelance Projects', value: '3+', color: '#1dbf73' },
                  { label: 'Internships', value: '02', color: '#58a6ff' },
                  { label: 'Months of Experience', value: '3+', color: '#7ee787' },
                ].map((s, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-mono text-xs text-secondary">{s.label}</span>
                    <span className="font-display font-bold text-lg" style={{ color: s.color }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── RIGHT: Timeline ─── */}
          <div className="pt-2">
            {expData.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}

            <div className="h-10" />
          </div>

        </div>
      </div>
    </section>
    </>
  );
};

export default Experience;
