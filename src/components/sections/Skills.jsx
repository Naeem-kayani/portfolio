import React from 'react';

const skillsData = [
  {
    category: 'AI Agents & LLMs',
    colorHex: '#22d3ee',
    badge: 'AI',
    skills: [
      'LangGraph & LangChain',
      'Multi-Agent Orchestration',
      'RAG & Semantic Routing',
      'Multi-LLM Failover (Gemini/Groq)',
      'Pinecone & Qdrant Vector DBs',
      'Vision OCR & Document AI',
      'TensorFlow, Keras & OpenCV',
    ],
  },
  {
    category: 'Frontend Systems',
    colorHex: '#818cf8',
    badge: 'UI',
    skills: [
      'Next.js (App Router)',
      'React 19 & TypeScript',
      'Tailwind CSS',
      'Redux & Zustand',
      'Core Web Vitals & Local SEO',
      'Material UI & Framer Motion',
      'Responsive Pixel-Precision UI',
    ],
  },
  {
    category: 'Backend & APIs',
    colorHex: '#10b981',
    badge: 'API',
    skills: [
      'Python & FastAPI',
      'Node.js & Express.js',
      'ASP.NET Core 10 (.NET)',
      'REST APIs & WebSockets',
      'JWT & RBAC Security',
      'WhatsApp & SMTP/IMAP Automation',
      'Clean Architecture',
    ],
  },
  {
    category: 'Data & Cloud Ops',
    colorHex: '#f59e0b',
    badge: 'OPS',
    skills: [
      'PostgreSQL & SQL Server',
      'MongoDB & Mongoose',
      'Supabase & Firebase',
      'SQLite WAL & Indexing',
      'Docker, Linux & Git/GitHub',
      'Vercel Serverless & CI/CD',
      'Postman & Puppeteer',
    ],
  },
];

const Skills = () => {
  return (
    <>
      <div className="section-beam" />
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <p className="section-label justify-center mb-4">Technical Stack</p>
            <h2 className="section-title text-4xl md:text-5xl mb-4">
              Production <span className="text-gradient">Arsenal.</span>
            </h2>
            <p className="text-sm max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Technologies deployed across enterprise web platforms, multi-agent AI pipelines, and automated growth engines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {skillsData.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                    style={{
                      background: `${group.colorHex}18`,
                      border: `1px solid ${group.colorHex}40`,
                      color: group.colorHex,
                    }}
                  >
                    {group.badge}
                  </div>
                  <div>
                    <h3
                      className="font-display font-bold text-sm"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {group.category}
                    </h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      {group.skills.length} capabilities
                    </p>
                  </div>
                </div>

                <div className="h-px mb-5" style={{ background: `${group.colorHex}28` }} />

                <ul className="space-y-2.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: group.colorHex }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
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
    </>
  );
};

export default Skills;
