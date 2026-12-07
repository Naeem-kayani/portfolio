import React, { useState } from 'react';
import { projects } from '../../data/projects';
import { FaGithub, FaExternalLinkAlt, FaCalendarAlt } from 'react-icons/fa';

const CATEGORIES = [
  'All Systems',
  'AI Agents & Automation',
  'Enterprise Full-Stack',
  'Client & Growth Systems',
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All Systems');

  const filtered =
    activeCategory === 'All Systems'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section id="projects" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="section-label mb-4">Selected Systems &amp; Case Studies</p>
              <h2 className="section-title text-4xl md:text-5xl">
                Production Work <span className="text-gradient">&amp; AI Builds.</span>
              </h2>
            </div>
            <a
              href="https://github.com/Naeem-kayani"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs py-2.5 px-5 flex items-center gap-2 self-start md:self-auto"
            >
              <FaGithub size={14} /> Explore All Repositories
            </a>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-12">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === 'All Systems'
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all duration-200"
                  style={{
                    background: active
                      ? 'linear-gradient(95deg, var(--accent), var(--accent-green))'
                      : 'var(--surface)',
                    color: active ? '#050914' : 'var(--text-secondary)',
                    border: active ? '1px solid transparent' : '1px solid var(--border)',
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Clean 2-Column High-Density Engineering Grid */}
          <div className="grid lg:grid-cols-2 gap-7">
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                className="group rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div>
                  {/* Image Header */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(11,19,38,0.95) 0%, rgba(11,19,38,0.2) 55%, transparent 100%)',
                      }}
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span
                        className="px-3 py-1 rounded-full font-mono text-[11px] font-bold"
                        style={{
                          background: 'rgba(5,9,20,0.82)',
                          border: '1px solid rgba(34,211,238,0.4)',
                          color: '#67e8f9',
                        }}
                      >
                        {project.badge}
                      </span>
                      <span
                        className="px-3 py-1 rounded-full font-mono text-[11px]"
                        style={{
                          background: 'rgba(5,9,20,0.75)',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#e2e8f0',
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-emerald-300 font-semibold">
                        {project.metrics}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {String(idx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3
                      className="font-display font-bold text-xl leading-snug mb-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.solution}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {project.features.map((f, fi) => (
                        <li
                          key={fi}
                          className="flex items-start gap-2.5 text-xs leading-relaxed"
                          style={{ color: 'var(--text-muted-light)' }}
                        >
                          <span style={{ color: 'var(--accent)' }} className="font-bold">
                            ›
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer — Zero "Coming Soon" Dead Badges */}
                <div
                  className="px-6 py-4 flex flex-wrap items-center gap-3"
                  style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-alt)' }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline text-xs py-2 px-4 flex items-center gap-2"
                    >
                      <FaGithub size={13} />
                      {project.githubLabel || 'View Code'}
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2 px-4 flex items-center gap-2"
                    >
                      {project.live.includes('cal.com') ? (
                        <FaCalendarAlt size={12} />
                      ) : (
                        <FaExternalLinkAlt size={11} />
                      )}
                      {project.liveLabel || 'Live Demo'}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
