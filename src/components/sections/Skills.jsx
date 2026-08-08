import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  {
    category: 'Frontend',
    color: '#00e5ff',
    icon: '🖥️',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Material UI', 'Framer Motion', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend',
    color: '#7c3aed',
    icon: '⚙️',
    skills: ['Node.js', 'Express.js', 'ASP.NET Core 10', 'FastAPI', 'Python', 'REST APIs', 'JWT Auth', 'WebSockets'],
  },
  {
    category: 'Databases',
    color: '#f59e0b',
    icon: '🗃️',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'Entity Framework Core', 'Mongoose'],
  },
  {
    category: 'Tools & DevOps',
    color: '#10b981',
    icon: '🛠️',
    skills: ['Git / GitHub', 'Vite', 'Three.js', 'GSAP', 'Cloudinary', 'Postman', 'Clean Architecture', 'Agile / Scrum'],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-28 md:py-36 relative">
      {/* Cyan glow */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label justify-center mb-4">Technical Skills</p>
          <h2 className="section-title text-4xl md:text-5xl">
            My <span className="text-gradient">Arsenal.</span>
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">
            Technologies I use to bring ideas from concept to production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillsData.map((group, i) => (
            <div
              key={i}
              className="skill-card glass border border-white/5 rounded-2xl p-6 hover:border-opacity-40 transition-all duration-300 group cursor-default"
              style={{ '--hover-color': group.color }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${group.color}15` }}
                >
                  {group.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-primary text-sm">{group.category}</h3>
                  <p className="font-mono text-muted text-xs">{group.skills.length} tools</p>
                </div>
              </div>

              {/* Accent line */}
              <div className="h-px mb-5" style={{ background: `${group.color}20` }} />

              {/* Skills list */}
              <ul className="space-y-2.5">
                {group.skills.map((skill, si) => (
                  <li key={si} className="flex items-center gap-3 group/skill">
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: group.color }} />
                    <span className="font-body text-sm text-muted-light group-hover/skill:text-primary transition-colors duration-200">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
