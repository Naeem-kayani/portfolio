import React, { useEffect, useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaStar, FaWhatsapp } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { personalData } from '../../data/personal';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Full-Stack Web Development',
    description: 'End-to-end product delivery across React, .NET, FastAPI, Node.js, databases, and deployment-ready architecture.',
  },
  {
    title: 'MERN Stack Development',
    description: 'Modern MERN builds for dashboards, portals, SaaS tools, admin systems, and role-based business applications.',
  },
  {
    title: 'React Frontend Development',
    description: 'Responsive interfaces, refined component systems, and production-grade user experiences built with React and TypeScript.',
  },
  {
    title: 'Python / FastAPI Development',
    description: 'Fast, clean backend services for analytics, workflows, authenticated APIs, and AI-assisted product features.',
  },
  {
    title: 'ASP.NET Core / .NET Development',
    description: 'Enterprise-grade systems with Clean Architecture, secure workflows, structured data layers, and maintainable APIs.',
  },
  {
    title: 'WordPress / Avada / Elementor',
    description: 'Freelance WordPress delivery for custom marketing sites, business websites, and polished visual presentation.',
  },
  {
    title: 'AI-Integrated Web Applications',
    description: 'Practical AI-enhanced workflows for medical, analytics, and operations use cases without overstating outcomes.',
  },
];

const expertise = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind', 'MUI', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'FastAPI', 'ASP.NET Core', '.NET'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'Firebase'],
  },
  {
    title: 'AI / ML',
    items: ['Python', 'OpenCV', 'TensorFlow', 'CNN', 'NLP'],
  },
];

const buildItems = [
  'Admin dashboards',
  'Doctor/patient systems',
  'Lab management systems',
  'Customer management systems',
  'E-commerce platforms',
  'Authentication/role-based systems',
  'REST APIs',
  'AI-integrated applications',
  'WordPress websites',
];

const processSteps = ['Discover', 'Plan', 'Design', 'Build', 'Test', 'Deploy'];

const freelanceHighlights = [
  {
    title: 'Wilson Studios Photography',
    client: 'rosspwilson · United Kingdom',
    detail: 'Delivered a highly professional website with a polished freelance workflow and premium presentation.',
  },
  {
    title: 'MVP brought to life',
    client: 'ewithers82 · United States',
    detail: 'Built an MVP concept and brought it to life with production-minded structure and delivery.',
  },
  {
    title: 'Complex bug fixes and UI improvements',
    client: 'jessyd · Canada',
    detail: 'Fixed backend issues and improved frontend UI to stabilize the product experience.',
  },
  {
    title: 'Logistics platforms',
    client: 'MTS Logistics',
    detail: 'Built logistics-oriented platforms with practical workflows and scalable application structure.',
  },
];

const engineeringProjects = [
  {
    title: 'PMA Doctor Directory & Verification System',
    tech: 'ASP.NET Core 10, React 19, TypeScript, PostgreSQL, EF Core, JWT, Clean Architecture, Cloudinary, Zustand',
    highlights: [
      'Secure platform for doctor verification and PMDC enforcement',
      'Role-based workflows with Admin panel and Doctor portal',
      'Secure document management and searchable hospital directory',
    ],
  },
  {
    title: 'PracSmart — Smart Medical Practice Software',
    tech: 'MERN Stack, AI Integration',
    highlights: [
      'Transforms paper-based medical records into a connected digital system',
      'Three modules: Patient, Doctor, and Admin',
      'QR code document access and AI-assisted clinical insights',
      'AI medical decision-support chatbot',
    ],
  },
  {
    title: 'Customer Management Dashboard',
    tech: 'React, FastAPI, Python, MongoDB, Material UI, Context API, Recharts, Pydantic',
    highlights: [
      'Robust authentication and customer CRUD operations',
      'Real-time analytics dashboard and advanced search',
      'CSV export backed by a fast FastAPI backend',
    ],
  },
  {
    title: 'Diagnostic Testing Lab Management System',
    tech: 'MERN Stack, Vite, Tailwind CSS, JWT, Framer Motion',
    highlights: [
      'Role-based access for Patients, Lab Staff, and Administrators',
      'Streamlines diagnostic testing workflows',
      'Built for responsive, production-oriented lab operations',
    ],
  },
];

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.services-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(88,166,255,0.08) 0%, transparent 68%)' }} />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(210,168,255,0.08) 0%, transparent 68%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="services-reveal max-w-4xl mb-14">
          <p className="section-label mb-4">Services</p>
          <h1 className="section-title text-5xl md:text-6xl mb-6">Services</h1>
          <p className="text-secondary text-lg leading-relaxed max-w-3xl">
            I build practical digital products for teams, founders, and freelance clients across React, .NET, FastAPI, Python, and WordPress.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="tag">{personalData.semestersCompleted}</span>
            {personalData.domainExperience.map((domain) => (
              <span key={domain} className="tag">{domain}</span>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10">
          <div className="space-y-4">
            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <p className="font-mono text-xs tracking-[0.3em] uppercase text-accent mb-2">Freelance Experience</p>
                  <h2 className="font-display text-3xl md:text-4xl text-primary">Fiverr profile and client feedback</h2>
                </div>
                <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex">
                  <SiFiverr /> View Fiverr Profile
                </a>
              </div>

              <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-6">
                <div className="rounded-3xl border border-white/10 bg-[#0f1726] p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1dbf73]/10 text-[#7ee787] border border-[#1dbf73]/20">
                      <SiFiverr size={22} />
                    </span>
                    <div>
                      <p className="font-display text-xl text-primary">Fiverr</p>
                      <p className="text-sm text-muted-light">Professional freelance profile</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-[#7ee787]">
                    <FaStar />
                    <span className="font-display text-2xl text-primary">5.0 Stars</span>
                  </div>

                  <div className="space-y-2 text-sm text-secondary">
                    <p><span className="text-primary">WordPress Development:</span> custom setups, Avada, Elementor</p>
                    <p><span className="text-primary">Full-Stack Web Applications:</span> MERN Stack, Django, FastAPI, .NET</p>
                    <p><span className="text-primary">SaaS & MVP Development:</span> dashboards, logistics systems, and scalable product builds</p>
                  </div>
                </div>

                <div className="grid gap-3">
                  {freelanceHighlights.map((item) => (
                    <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="font-display text-xl text-primary">{item.title}</h3>
                          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mt-1">{item.client}</p>
                        </div>
                        <span className="rounded-full border border-[#1dbf73]/20 bg-[#1dbf73]/10 px-3 py-1 text-xs text-[#7ee787]">Verified work</span>
                      </div>
                      <p className="text-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="font-display text-3xl text-primary">Services offered</h2>
                <span className="font-mono text-xs text-muted-light uppercase tracking-[0.25em]">Premium delivery</span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <div key={service.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
                    <h3 className="font-display text-xl text-primary mb-3">{service.title}</h3>
                    <p className="text-secondary leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="font-display text-3xl text-primary">Recent engineering projects</h2>
                <a href="#projects" className="text-sm text-accent hover:text-primary transition-colors no-underline">See homepage portfolio</a>
              </div>

              <div className="grid gap-4">
                {engineeringProjects.map((project, index) => (
                  <div key={project.title} className="rounded-3xl border border-white/10 bg-[#0f1726] p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                      <div>
                        <p className="font-mono text-xs text-accent uppercase tracking-[0.25em] mb-2">Project 0{index + 1}</p>
                        <h3 className="font-display text-2xl text-primary leading-tight">{project.title}</h3>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-secondary">Recent work</span>
                    </div>

                    <p className="text-sm text-muted-light mb-4">{project.tech}</p>

                    <ul className="space-y-2">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm text-secondary">
                          <span className="mt-1 inline-flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <h2 className="font-display text-3xl text-primary mb-4">Technology Expertise</h2>
              <div className="space-y-4">
                {expertise.map((group) => (
                  <div key={group.title}>
                    <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-3">{group.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="tag">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <h2 className="font-display text-3xl text-primary mb-4">What I build</h2>
              <div className="flex flex-wrap gap-2">
                {buildItems.map((item) => (
                  <span key={item} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-secondary">{item}</span>
                ))}
              </div>
            </div>

            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <h2 className="font-display text-3xl text-primary mb-4">Process</h2>
              <div className="grid grid-cols-2 gap-3">
                {processSteps.map((step, index) => (
                  <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="font-mono text-xs text-accent">0{index + 1}</span>
                    <span className="text-sm text-primary">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="services-reveal surface-panel rounded-[2rem] p-6 md:p-7">
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-3">Final CTA</p>
              <h2 className="font-display text-3xl text-primary mb-4">Have a project in mind?</h2>
              <p className="text-secondary leading-relaxed mb-6">
                Start a conversation for freelance delivery, product builds, or a custom web application.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">
                  <SiFiverr /> View Fiverr Profile
                </a>
                <a href="https://wa.me/923135305649?text=Hi%20Muhammad%20Naeem%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex">
                  <FaWhatsapp /> Start a Conversation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
