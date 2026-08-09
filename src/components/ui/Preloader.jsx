import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ isLoaded }) => {
  const loaderRef    = useRef(null);
  const progressRef  = useRef(null);
  const barRef       = useRef(null);
  const nameRef      = useRef(null);
  const subtitleRef  = useRef(null);

  useEffect(() => {
    // Entrance
    gsap.fromTo(nameRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    );
    gsap.fromTo(subtitleRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.5 }
    );

    // Progress bar
    gsap.to(barRef.current, {
      scaleX: 1, duration: 1.6, ease: 'power2.inOut', transformOrigin: 'left',
    });

    // Counter
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 100, duration: 1.6, ease: 'power2.inOut',
      onUpdate: () => { if (progressRef.current) progressRef.current.textContent = Math.round(obj.val) + '%'; },
    });
  }, []);

  useEffect(() => {
    if (isLoaded && loaderRef.current) {
      gsap.to(loaderRef.current, {
        yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.3,
      });
    }
  }, [isLoaded]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: '#0a0f1e' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(34,211,238,0.06) 0%, transparent 70%)' }} />

      {/* Ring */}
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(34,211,238,0.07)', animation: 'rotate-slow 15s linear infinite' }} />
      <div className="absolute w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(34,211,238,0.05)', animation: 'rotate-slow 10s linear infinite reverse' }} />

      <div className="relative text-center">
        {/* Name */}
        <div ref={nameRef} style={{ opacity: 0 }}>
          <p className="font-mono text-[11px] tracking-[0.5em] uppercase mb-4"
            style={{ color: 'rgba(34,211,238,0.6)' }}>Loading</p>
          <h1 className="font-display font-black text-5xl md:text-6xl tracking-tighter mb-1"
            style={{ color: '#f1f5f9' }}>
            NAEEM<span style={{ color: '#22d3ee' }}>.</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p ref={subtitleRef} className="font-mono text-xs tracking-widest uppercase mt-3 mb-10"
          style={{ color: 'rgba(148,163,184,0.7)', opacity: 0 }}>
          Full-Stack Software Engineer
        </p>

        {/* Progress bar */}
        <div className="w-48 md:w-64 mx-auto h-px relative overflow-hidden mb-3"
          style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div ref={barRef} className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, #22d3ee, #38bdf8)',
              boxShadow: '0 0 12px rgba(34,211,238,0.8)',
              scaleX: 0, transformOrigin: 'left',
            }} />
        </div>
        <p ref={progressRef} className="font-mono text-xs"
          style={{ color: 'rgba(34,211,238,0.8)' }}>0%</p>
      </div>

      <div className="absolute bottom-8 font-mono text-[10px] tracking-[0.35em] uppercase"
        style={{ color: 'rgba(100,116,139,0.6)' }}>
        Muhammad Naeem Kayani · CUST
      </div>
    </div>
  );
};

export default Preloader;
