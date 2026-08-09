import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * CinematicBackground
 * Full-page fixed 3D parallax layer — geometric rings and floating shapes
 * that drift at different Z depths as you scroll, creating a movie-like depth.
 */
const CinematicBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Layer 1 — slowest (far away)
      gsap.to('.bg-layer-far', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 3 },
      });

      // Layer 2 — medium
      gsap.to('.bg-layer-mid', {
        yPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.8 },
      });

      // Layer 3 — closest (fastest)
      gsap.to('.bg-layer-near', {
        yPercent: -55,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1 },
      });

      // Rotation on the rings
      gsap.to('.ring-rotate-1', {
        rotation: 360,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 4 },
      });
      gsap.to('.ring-rotate-2', {
        rotation: -180,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 6 },
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ perspective: '800px', perspectiveOrigin: '50% 40%' }}>

      {/* ── FAR LAYER — largest, slowest, most blurred ───────── */}
      <div className="bg-layer-far absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
        {/* Giant ring top-right */}
        <div className="ring-rotate-1 absolute"
          style={{
            width: '700px', height: '700px',
            borderRadius: '50%',
            top: '-10%', right: '-15%',
            border: '1px solid rgba(var(--accent-rgb,34,211,238),0.07)',
            boxShadow: 'inset 0 0 60px rgba(var(--accent-rgb,34,211,238),0.04)',
          }} />
        {/* Large blurred orb bottom-left */}
        <div className="absolute" style={{
          width: '600px', height: '600px',
          borderRadius: '50%',
          bottom: '5%', left: '-10%',
          background: 'radial-gradient(circle, rgba(var(--accent-rgb,34,211,238),0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* ── MID LAYER ────────────────────────────────────────── */}
      <div className="bg-layer-mid absolute inset-0">
        {/* Rotating ring mid-left */}
        <div className="ring-rotate-2 absolute"
          style={{
            width: '450px', height: '450px',
            borderRadius: '50%',
            top: '30%', left: '-8%',
            border: '1px solid rgba(var(--accent-rgb,34,211,238),0.09)',
          }} />
        {/* Blob shape center-right */}
        <div className="absolute"
          style={{
            width: '350px', height: '280px',
            borderRadius: '40% 60% 60% 40% / 50% 40% 60% 50%',
            top: '45%', right: '8%',
            background: 'var(--geo-color-2,rgba(99,102,241,0.08))',
            filter: 'blur(40px)',
            animation: 'float-slow 12s ease-in-out infinite',
          }} />
        {/* Small ring */}
        <div className="absolute"
          style={{
            width: '200px', height: '200px',
            borderRadius: '50%',
            top: '65%', left: '30%',
            border: '1px solid rgba(var(--accent-rgb,34,211,238),0.06)',
          }} />
      </div>

      {/* ── NEAR LAYER — fastest, sharpest ──────────────────── */}
      <div className="bg-layer-near absolute inset-0">
        {/* Small accent orb */}
        <div className="absolute"
          style={{
            width: '180px', height: '180px',
            borderRadius: '50%',
            top: '20%', right: '20%',
            background: 'radial-gradient(circle, rgba(var(--accent-rgb,34,211,238),0.12) 0%, transparent 70%)',
            filter: 'blur(24px)',
            animation: 'pulse-glow 5s ease-in-out infinite',
          }} />
        {/* Dot cluster top-left */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute rounded-full"
            style={{
              width: i % 2 === 0 ? '4px' : '2px',
              height: i % 2 === 0 ? '4px' : '2px',
              top: `${10 + i * 12}%`,
              left: `${5 + i * 3}%`,
              background: 'var(--accent)',
              opacity: 0.25 + i * 0.05,
              animation: `float-${i % 2 === 0 ? 'slow' : 'medium'} ${7 + i}s ease-in-out infinite ${i * 0.5}s`,
            }} />
        ))}
        {/* Right edge dots */}
        {[...Array(4)].map((_, i) => (
          <div key={`r${i}`} className="absolute rounded-full"
            style={{
              width: '3px', height: '3px',
              top: `${40 + i * 15}%`, right: `${3 + i * 2}%`,
              background: 'var(--accent)',
              opacity: 0.2,
              animation: `float-medium ${8 + i}s ease-in-out infinite ${i * 0.7}s`,
            }} />
        ))}
      </div>
    </div>
  );
};

export default CinematicBackground;
