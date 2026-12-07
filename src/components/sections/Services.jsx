import React from 'react';
import { FaStar, FaWhatsapp, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { HiArrowRight } from 'react-icons/hi';
import { personalData } from '../../data/personal';

const serviceCards = [
  {
    id: '01',
    title: 'High-Converting Websites & SaaS',
    tagline: 'Next.js · React · FastAPI · ASP.NET Core',
    description:
      'Custom high-speed web applications, SaaS MVPs, and conversion-focused business websites engineered for 95+ speed, mobile UX, and full source-code ownership.',
    image: '/service_fullstack.jpg',
    color: '#22d3ee',
    tags: ['Next.js', 'React 19', 'TypeScript', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: '02',
    title: 'AI Agents & Workflow Automation',
    tagline: '24/7 AI Receptionists · LangGraph · RAG',
    description:
      'Production multi-agent AI workflows, 24/7 Website/WhatsApp booking assistants, document OCR extraction, and multi-LLM failover systems that automate business operations.',
    image: '/service_ai.jpg',
    color: '#818cf8',
    tags: ['LangGraph', 'LangChain', 'RAG', 'Pinecone', 'WhatsApp AI'],
  },
  {
    id: '03',
    title: 'Local SEO & Digital Growth Systems',
    tagline: 'Google Maps Ranking · Core Web Vitals',
    description:
      'Technical SEO, Google Business Profile optimization, schema architecture, and automated lead-capture funnels built to turn local searches into booked customers.',
    image: '/service_wordpress.jpg',
    color: '#10b981',
    tags: ['Local SEO', 'Google Maps', 'Core Web Vitals', 'WordPress', 'Lead Gen'],
  },
];

const reviews = [
  {
    name: 'rosspwilson',
    country: 'United Kingdom',
    text: 'Delivered a highly professional website with a polished workflow and premium presentation.',
    project: 'Wilson Studios Photography',
  },
  {
    name: 'ewithers82',
    country: 'United States',
    text: 'Built my MVP concept and brought it to life — exactly what I envisioned. Production-ready.',
    project: 'Custom SaaS MVP',
  },
  {
    name: 'jessyd',
    country: 'Canada',
    text: 'Fixed complex backend bugs and improved the frontend UI — great communicator.',
    project: 'Full-Stack Engineering',
  },
];

const Services = () => {
  return (
    <>
      <div className="section-beam mx-auto max-w-7xl px-6" />

      <section id="services" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="section-label justify-center mb-4">Core Capabilities</p>
            <h2 className="section-title text-4xl md:text-5xl mb-4">
              Services <span className="text-gradient">&amp; Client Impact.</span>
            </h2>
            <p
              className="text-base max-w-2xl mx-auto leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Partner with an engineer who owns the full stack — from AI architecture and backend APIs to conversion-focused frontends and SEO growth.
            </p>

            <div className="flex items-center justify-center gap-3.5 mt-8 flex-wrap">
              <a
                href={personalData.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
              >
                <FaCalendarAlt size={13} /> Book Free 15-Min Google Meet
              </a>
              <a
                href={personalData.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-semibold no-underline"
                style={{
                  background: 'rgba(16,185,129,0.12)',
                  border: '1px solid rgba(16,185,129,0.35)',
                  color: '#34d399',
                }}
              >
                <SiFiverr size={15} />
                5.0★ Verified Fiverr Escrow
              </a>
              <a
                href={personalData.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs"
              >
                <FaWhatsapp size={15} style={{ color: '#22c55e' }} />
                WhatsApp Direct
              </a>
            </div>
          </div>

          {/* 3 Always-Crisp Service Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {serviceCards.map((svc) => (
              <div
                key={svc.id}
                className="group rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ filter: 'brightness(0.78)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to bottom, transparent 35%, var(--surface) 100%)',
                      }}
                    />
                    <div
                      className="absolute top-4 left-4 w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold"
                      style={{
                        background: 'rgba(5,9,20,0.82)',
                        border: `1px solid ${svc.color}55`,
                        color: svc.color,
                      }}
                    >
                      {svc.id}
                    </div>
                  </div>

                  <div className="p-6">
                    <p
                      className="font-mono text-[11px] uppercase tracking-wider mb-1.5"
                      style={{ color: svc.color }}
                    >
                      {svc.tagline}
                    </p>
                    <h3
                      className="font-display font-bold text-xl mb-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {svc.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full"
                      style={{
                        background: `${svc.color}12`,
                        border: `1px solid ${svc.color}30`,
                        color: svc.color,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Client Reviews */}
          <div>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <p className="section-label mb-3">Verified Social Proof</p>
                <h3
                  className="font-display font-bold text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  International Client Reviews
                </h3>
              </div>
              <a
                href={personalData.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full no-underline"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  color: '#34d399',
                }}
              >
                <FaCheckCircle size={13} />
                <span className="font-mono text-xs font-semibold">
                  Verify 5.0★ Reviews on Fiverr
                </span>
                <HiArrowRight size={13} />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((r) => (
                <div
                  key={r.name}
                  className="rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div className="flex gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((j) => (
                        <FaStar key={j} size={14} className="text-amber-400" />
                      ))}
                    </div>
                    <p
                      className="text-sm leading-relaxed mb-6"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      &ldquo;{r.text}&rdquo;
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTop: '1px solid var(--border)' }}
                  >
                    <div>
                      <p
                        className="font-mono text-xs font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        @{r.name}
                      </p>
                      <p
                        className="font-mono text-[11px] mt-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {r.country}
                      </p>
                    </div>
                    <span
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full"
                      style={{
                        background: 'rgba(34,211,238,0.1)',
                        border: '1px solid rgba(34,211,238,0.28)',
                        color: 'var(--accent)',
                      }}
                    >
                      {r.project}
                    </span>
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

export default Services;
