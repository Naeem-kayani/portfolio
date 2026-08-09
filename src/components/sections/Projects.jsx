import React, { useEffect, useRef, useState } from 'react';
import { projects } from '../../data/projects';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: cardRef.current, start: 'top 80%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  // 3D tilt on mouse move
  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cardRef.current, {
      rotationY: x * 10,
      rotationX: -y * 6,
      duration: 0.4,
      ease: 'power1.out',
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotationY: 0, rotationX: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)',
    });
    setHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Image */}
      <div className="w-full lg:w-1/2 relative group overflow-hidden rounded-2xl" style={{ boxShadow: hovered ? '0 30px 80px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.3)' }}>
        {/* Glow outline */}
        <div className={`absolute -inset-px rounded-2xl transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.3), rgba(124,58,237,0.3))' }} />

        <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
          <img
            ref={imgRef}
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="tag">{project.category}</span>
          </div>

          {/* Links (only show when links exist) */}
          <div className={`absolute top-4 right-4 flex gap-2 transition-all duration-300 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center glass border border-white/10 text-primary hover:text-accent transition-colors">
                <FaGithub size={15} />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center glass border border-white/10 text-primary hover:text-accent transition-colors">
                <FaExternalLinkAlt size={12} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-5">
          0{index + 1} / 0{projects.length}
        </p>
        <h3 className="font-display font-bold text-3xl md:text-4xl text-primary leading-tight mb-5">
          {project.title}
        </h3>
        <p className="text-muted-light leading-relaxed mb-5">{project.solution}</p>

        {/* Features */}
        <ul className="space-y-2 mb-5">
          {project.features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted">
              <span className="text-accent mt-0.5 flex-shrink-0">›</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-5 mb-5">
          {project.tech.map((t, i) => (
            <span key={i} className="tag">{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-5">
          {/* GitHub button */}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="btn-outline text-xs py-2.5 px-5 flex items-center gap-2">
              <FaGithub size={14} /> {project.githubLabel || 'View Code'}
            </a>
          ) : (
            <span className="btn-outline text-xs py-2.5 px-5 flex items-center gap-2 opacity-50 cursor-not-allowed">
              <FaGithub size={14} /> Coming Soon
            </span>
          )}

          {/* Live demo button — only when live URL exists */}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2">
              <FaExternalLinkAlt size={11} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);

  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section ref={sectionRef} id="projects" className="py-28 md:py-35 relative overflow-hidden">
      <div className="orb orb-blue w-[450px] h-[450px] absolute -right-32 top-1/4 pointer-events-none" style={{ opacity: 0.5 }} />
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-20">
          <div>
            <p className="section-label mb-5">Selected Work</p>
            <h2 className="section-title text-4xl md:text-5xl">
              Things I've <span className="text-gradient">Built.</span>
            </h2>
          </div>
          <a href={`https://github.com/Naeem-kayani`} target="_blank" rel="noopener noreferrer"
            className="btn-outline text-xs py-2.5 px-5 flex items-center gap-2 self-start md:self-auto">
            <FaGithub size={14} /> View All on GitHub
          </a>
        </div>

        {/* Projects */}
        <div className="space-y-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
    </>
  );
};


export default Projects;
