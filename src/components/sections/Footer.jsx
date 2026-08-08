import React from 'react';

import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { personalData } from '../../data/personal';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden pt-20 pb-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="surface-panel rounded-[2rem] p-8 md:p-10 lg:p-12">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-start">
            <div>
              <p className="font-mono text-xs tracking-[0.35em] uppercase text-accent mb-4">Closing note</p>
              <h2 className="font-display text-4xl md:text-5xl text-primary leading-tight mb-4">Let&apos;s build something meaningful.</h2>
              <p className="text-secondary max-w-2xl leading-relaxed mb-8">
                {personalData.name} · {personalData.title}. Building reliable products, clean systems, and freelance work that stays honest about scope and impact.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#hero" className="btn-outline">Home</a>
                <a href="#projects" className="btn-outline">Work</a>
                <a href="#services" className="btn-outline">Services</a>
                <a href="#contact" className="btn-outline">Contact</a>
              </div>
            </div>

            <div className="space-y-4">
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-secondary hover:text-primary transition-colors no-underline">
                <span className="flex items-center gap-3"><FaGithub /> GitHub</span>
                <span className="text-xs text-muted-light">Profile</span>
              </a>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-secondary hover:text-primary transition-colors no-underline">
                <span className="flex items-center gap-3"><FaLinkedin /> LinkedIn</span>
                <span className="text-xs text-muted-light">Network</span>
              </a>
              <a href={personalData.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-secondary hover:text-primary transition-colors no-underline">
                <span className="flex items-center gap-3"><FaWhatsapp /> WhatsApp</span>
                <span className="text-xs text-muted-light">Chat</span>
              </a>
              <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-secondary hover:text-primary transition-colors no-underline">
                <span className="flex items-center gap-3"><SiFiverr /> Fiverr</span>
                <span className="text-xs text-muted-light">Freelance</span>
              </a>
              <a href={`mailto:${personalData.email}`} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-secondary hover:text-primary transition-colors no-underline">
                <span className="flex items-center gap-3"><FaEnvelope /> Email</span>
                <span className="text-xs text-muted-light">Direct</span>
              </a>
              <a href={personalData.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">Resume</a>
            </div>
          </div>

          <div className="divider my-8" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-light">
            <p>Copyright © {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
            <p>Full-Stack Software Engineer</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;