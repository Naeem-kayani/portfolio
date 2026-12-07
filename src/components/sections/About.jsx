import React from 'react';
import { personalData } from '../../data/personal';
import { RiRocketLine, RiBrainLine, RiStackLine } from 'react-icons/ri';
import { HiLightningBolt } from 'react-icons/hi';
import { FaAward } from 'react-icons/fa';

const pillars = [
  {
    Icon: HiLightningBolt,
    title: 'Performance Engineering',
    text: 'Measured 70% dashboard load-time reduction through server-side pagination, lazy loading & indexed queries.',
    tag: 'Next.js · React · Core Web Vitals',
    color: '#f59e0b',
  },
  {
    Icon: RiBrainLine,
    title: 'Production Multi-Agent AI',
    text: 'Autonomous LangGraph & LangChain pipelines with RAG retrieval, semantic caching, and 4-tier LLM failover.',
    tag: 'LangGraph · Gemini · Groq · Pinecone',
    color: '#22d3ee',
  },
  {
    Icon: RiStackLine,
    title: 'Clean Enterprise Architecture',
    text: 'Modular REST APIs, role-based access control, schema validation & secure cloud integrations built to scale.',
    tag: 'FastAPI · Node.js · ASP.NET Core · SQL',
    color: '#10b981',
  },
  {
    Icon: RiRocketLine,
    title: 'End-to-End Business Growth',
    text: 'Conversion-first websites, Local SEO & 24/7 AI lead automation engineered for real international revenue.',
    tag: '5.0★ UK · US · Canada · UAE',
    color: '#818cf8',
  },
];

const About = () => {
  return (
    <>
      <div className="section-beam" />
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="mb-14">
            <p className="section-label mb-4">Engineering Philosophy</p>
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <h2 className="section-title text-4xl md:text-5xl lg:col-span-5">
                Systems Built For{' '}
                <span className="text-gradient">Production Scale.</span>
              </h2>
              <p
                className="leading-relaxed text-sm md:text-base lg:col-span-7"
                style={{ color: 'var(--text-secondary)' }}
              >
                {personalData.about}
              </p>
            </div>
          </div>

          {/* 4 Engineering Pillars (100% Crisp Always-Visible Cards) */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-14">
            {pillars.map(({ Icon, title, text, tag, color }) => (
              <div
                key={title}
                className="rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: `${color}15`,
                      border: `1px solid ${color}35`,
                    }}
                  >
                    <Icon size={22} style={{ color }} />
                  </div>
                  <h3
                    className="font-display font-bold text-base mb-2.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {text}
                  </p>
                </div>
                <p
                  className="font-mono text-[11px] pt-3.5"
                  style={{
                    color,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  {tag}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Credentials & Recognition Strip (Replaces Student CGPA/Coursework Box) */}
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="flex items-center gap-2.5 mb-6">
              <FaAward size={18} style={{ color: 'var(--accent)' }} />
              <p
                className="font-mono text-xs uppercase tracking-widest font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                Verified Credentials &amp; Recognition
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {personalData.credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="rounded-xl p-4"
                  style={{
                    background: 'var(--bg-alt)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <p
                    className="font-display font-bold text-sm mb-1"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cred.label}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {cred.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
