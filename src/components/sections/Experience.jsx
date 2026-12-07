import React from 'react';
import { experience } from '../../data/experience';
import { HiLocationMarker, HiCalendar, HiOfficeBuilding } from 'react-icons/hi';
import { RiCodeSSlashLine } from 'react-icons/ri';

const Experience = () => {
  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section id="experience" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-16">
            {/* Left Summary Column */}
            <div>
              <p className="section-label mb-4">Engineering Track Record</p>
              <h2 className="section-title text-4xl md:text-5xl mb-5">
                Career <span className="text-gradient">Timeline.</span>
              </h2>
              <p
                className="leading-relaxed text-sm mb-8"
                style={{ color: 'var(--text-secondary)' }}
              >
                Hands-on delivery across AI engineering teams, enterprise healthcare systems, and international client consulting.
              </p>

              <div
                className="rounded-2xl p-6"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <p
                  className="font-mono text-xs uppercase tracking-widest mb-5"
                  style={{ color: 'var(--accent)' }}
                >
                  // verified impact
                </p>
                <div className="space-y-4">
                  {[
                    { label: 'Production Systems', value: '12+', color: '#22d3ee' },
                    { label: 'Client Rating (UK/US/CA)', value: '5.0★', color: '#f59e0b' },
                    { label: 'Measured Speed Lift', value: '70%', color: '#10b981' },
                    { label: 'AI Failover Stack', value: '4-Tier', color: '#818cf8' },
                  ].map((s) => (
                    <div key={s.label} className="flex justify-between items-center">
                      <span
                        className="font-mono text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {s.label}
                      </span>
                      <span
                        className="font-display font-bold text-lg"
                        style={{ color: s.color }}
                      >
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Timeline Cards */}
            <div className="space-y-7">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative flex gap-5">
                  {idx < experience.length - 1 && (
                    <div
                      className="hidden sm:block absolute left-5 top-12 bottom-[-28px] w-px"
                      style={{
                        background: `linear-gradient(to bottom, ${exp.color}66, transparent)`,
                      }}
                    />
                  )}

                  <div className="hidden sm:flex flex-shrink-0 pt-1">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background: `${exp.color}15`,
                        border: `2px solid ${exp.color}55`,
                      }}
                    >
                      <RiCodeSSlashLine size={16} style={{ color: exp.color }} />
                    </div>
                  </div>

                  <div
                    className="flex-1 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        {exp.status === 'current' && (
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold mb-2"
                            style={{
                              background: 'rgba(16,185,129,0.12)',
                              border: '1px solid rgba(16,185,129,0.35)',
                              color: '#34d399',
                            }}
                          >
                            ● Active Role
                          </span>
                        )}
                        <h3
                          className="font-display font-bold text-xl"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <HiOfficeBuilding size={14} style={{ color: exp.color }} />
                          <span className="font-mono text-sm font-medium" style={{ color: exp.color }}>
                            {exp.company}
                          </span>
                        </div>
                      </div>

                      <div className="sm:text-right font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                        <div className="flex sm:justify-end items-center gap-1.5">
                          <HiCalendar size={12} /> {exp.period}
                        </div>
                        <div className="flex sm:justify-end items-center gap-1.5 mt-1">
                          <HiLocationMarker size={12} /> {exp.location}
                        </div>
                      </div>
                    </div>

                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {exp.description}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs leading-relaxed"
                          style={{ color: 'var(--text-muted-light)' }}
                        >
                          <span
                            className="font-mono text-[10px] px-1.5 py-0.5 rounded mt-0.5 flex-shrink-0"
                            style={{
                              background: `${exp.color}15`,
                              color: exp.color,
                              border: `1px solid ${exp.color}30`,
                            }}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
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

export default Experience;
