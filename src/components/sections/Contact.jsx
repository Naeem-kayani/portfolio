import React, { useEffect, useRef } from 'react';
import { personalData } from '../../data/personal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-elem',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-28 md:py-36 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="contact-elem mb-12">
          <p className="section-label mb-2">Get in touch</p>
          <h2 className="section-title text-3xl md:text-5xl">
            Let's <span className="text-gradient">Connect</span>
          </h2>
        </div>

        <div className="contact-elem grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-secondary mb-8 text-lg">
              I'm currently available for freelance work and full-time opportunities. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href={`mailto:${personalData.email}`} className="btn-primary inline-flex items-center gap-2">
              <FaEnvelope /> Say Hello
            </a>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <h3 className="font-mono text-sm text-primary mb-2">Social Profiles</h3>
            <div className="flex flex-wrap gap-4">
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff] text-secondary hover:text-primary transition-all">
                <FaGithub /> GitHub
              </a>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161b22] border border-[#30363d] hover:border-[#58a6ff] text-secondary hover:text-primary transition-all">
                <FaLinkedin /> LinkedIn
              </a>
              <a href={personalData.fiverr} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161b22] border border-[#30363d] hover:border-[#1dbf73] text-secondary hover:text-[#1dbf73] transition-all">
                <SiFiverr /> Fiverr
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
