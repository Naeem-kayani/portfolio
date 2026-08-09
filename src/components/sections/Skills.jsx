import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  { category: 'Frontend',       colorHex: '#22d3ee', icon: '🖥️',
    skills: ['React.js','Next.js','TypeScript','JavaScript (ES6+)','Tailwind CSS','Material UI','Framer Motion','HTML5 / CSS3'] },
  { category: 'Backend',        colorHex: '#818cf8', icon: '⚙️',
    skills: ['Node.js','Express.js','ASP.NET Core 10','FastAPI','Python','REST APIs','JWT Auth','WebSockets'] },
  { category: 'Databases',      colorHex: '#f59e0b', icon: '🗃️',
    skills: ['MongoDB','PostgreSQL','MySQL','SQL Server','Entity Framework Core','Mongoose'] },
  { category: 'Tools & DevOps', colorHex: '#22c55e', icon: '🛠️',
    skills: ['Git / GitHub','Vite','Three.js','GSAP','Cloudinary','Postman','Clean Architecture','Agile / Scrum'] },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading 3D
      gsap.fromTo('.skills-heading',
        { opacity: 0, rotationX: 40, y: 50, transformOrigin: 'top center' },
        { opacity: 1, rotationX: 0, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-heading', start: 'top 88%', toggleActions: 'play none none reverse' } }
      );

      // Cards flip in from different sides with stagger
      gsap.fromTo('.skill-card:nth-child(odd)',
        { opacity: 0, rotationY: -50, x: -60, transformOrigin: 'right center' },
        { opacity: 1, rotationY: 0, x: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' } }
      );
      gsap.fromTo('.skill-card:nth-child(even)',
        { opacity: 0, rotationY: 50, x: 60, transformOrigin: 'left center' },
        { opacity: 1, rotationY: 0, x: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' } }
      );

      // Skill items slide in one by one on hover
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="section-beam" />
      <section ref={sectionRef} id="skills" className="py-24 md:py-32 relative overflow-hidden">
        <div className="orb orb-blue w-[500px] h-[500px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ opacity: 0.45 }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="skills-heading text-center mb-14">
            <p className="section-label justify-center mb-4">Technical Skills</p>
            <h2 className="section-title text-4xl md:text-5xl mb-4">
              My <span className="text-gradient">Arsenal.</span>
            </h2>
            <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Technologies I use to bring ideas from concept to production.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5" style={{ perspective: '1000px' }}>
            {skillsData.map((group, i) => (
              <div key={i}
                className="skill-card tilt-card group relative rounded-[16px] p-6 cursor-default transition-all duration-300"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${group.colorHex}40`; e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.3), 0 0 40px ${group.colorHex}12`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>

                {/* Corner glow on hover */}
                <div className="absolute top-0 left-0 w-28 h-28 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-tl-[16px] pointer-events-none"
                  style={{ background: `radial-gradient(circle at top left, ${group.colorHex}18, transparent 70%)` }} />

                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: `${group.colorHex}12`, border: `1px solid ${group.colorHex}22` }}>
                    {group.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{group.category}</h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{group.skills.length} tools</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px mb-5" style={{ background: `${group.colorHex}20` }} />

                {/* Skills list */}
                <ul className="space-y-2.5">
                  {group.skills.map((skill, si) => (
                    <li key={si} className="flex items-center gap-3 group/skill">
                      <span className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200 group-hover/skill:w-2.5"
                        style={{ background: group.colorHex }} />
                      <span className="text-sm transition-colors duration-200 group-hover/skill:text-[var(--text-primary)]"
                        style={{ color: 'var(--text-secondary)' }}>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
