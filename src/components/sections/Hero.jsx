import React from 'react';
import { personalData } from '../../data/personal';
import { FaGithub, FaLinkedin, FaCalendarAlt, FaStar, FaCheckCircle } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-24"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 -z-20" style={{ background: 'var(--bg)' }} />
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none -z-10" />
      <div
        className="orb orb-cyan w-[580px] h-[580px] -left-44 top-12 pointer-events-none"
        style={{ opacity: 0.32, zIndex: 0 }}
      />
      <div
        className="orb orb-blue w-[460px] h-[460px] -right-32 top-8 pointer-events-none"
        style={{ opacity: 0.28, zIndex: 0 }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Executive Copy Column */}
          <div className="lg:col-span-7">
            <div
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs mb-7"
              style={{
                background: 'rgba(16,185,129,0.12)',
                border: '1px solid rgba(16,185,129,0.32)',
                color: '#34d399',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Available for Senior Full-Stack / AI Roles &amp; High-Impact Builds
            </div>

            <h1
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] mb-5"
              style={{ color: 'var(--text-primary)' }}
            >
              Muhammad Naeem{' '}
              <span className="text-gradient">Kayani</span>
            </h1>

            <p
              className="font-mono text-sm sm:text-base font-medium mb-6"
              style={{ color: 'var(--accent)' }}
            >
              Applied AI Systems Architect · Full-Stack Engineer · Founder @ ScalePilot Studio
            </p>

            <p
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {personalData.subtitle} Trusted by founders and businesses across the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                UK, US, Canada, Europe &amp; UAE
              </strong>{' '}
              for production reliability, 70% measured speed gains, and autonomous AI workflows.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a href="#projects" className="btn-primary">
                Explore 10+ Systems
              </a>

              <a
                href={personalData.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <FaCalendarAlt size={14} style={{ color: 'var(--accent)' }} />
                Book 15-Min Google Meet
              </a>

              <a
                href={personalData.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] font-mono text-xs font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  border: '1px solid rgba(16,185,129,0.4)',
                  color: '#34d399',
                  background: 'rgba(16,185,129,0.1)',
                }}
              >
                <SiFiverr size={15} />
                5.0★ Fiverr Escrow
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-[12px] transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-[12px] transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <FaLinkedin size={17} />
                </a>
              </div>
            </div>

            {/* Verified Authority Metrics */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-7"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              {personalData.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl p-3.5"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <p
                    className="font-display font-extrabold text-2xl sm:text-3xl leading-none mb-1.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Executive Portrait Card (Clean Studio Suit Portrait) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px]">
              {/* Subtle Ambient Frame Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl blur-xl opacity-40 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(34,211,238,0.5), rgba(16,185,129,0.45), rgba(99,102,241,0.35))',
                }}
              />

              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid rgba(34,211,238,0.32)',
                }}
              >
                {/* Clean Chest-Up Studio Portrait — Zero Watermark */}
                <div className="relative aspect-[4/4.6] overflow-hidden bg-slate-900">
                  <img
                    src="/profile_full.png"
                    alt="Muhammad Naeem Kayani — Applied AI Systems Architect & Full-Stack Engineer"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Bottom subtle gradient for crisp floating card readability */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(5,9,20,0.94) 0%, rgba(5,9,20,0.55) 55%, transparent 100%)',
                    }}
                  />

                  {/* Verified Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                        Muhammad Naeem Kayani
                        <FaCheckCircle size={13} className="text-cyan-400" />
                      </p>
                      <p className="font-mono text-[11px] text-slate-300">
                        Founder · ScalePilot Studio
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-xs font-bold"
                      style={{
                        background: 'rgba(245,158,11,0.18)',
                        border: '1px solid rgba(245,158,11,0.4)',
                        color: '#fbbf24',
                      }}
                    >
                      <FaStar size={11} /> 5.0
                    </div>
                  </div>
                </div>

                {/* Bottom Credential Strip */}
                <div
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono"
                  style={{
                    background: 'var(--bg-alt)',
                    borderTop: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>IBM Certified Agentic AI</span>
                  <span style={{ color: 'var(--accent-green)' }}>● Remote Worldwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
