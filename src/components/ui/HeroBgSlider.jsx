import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * HeroBgSlider
 * ─────────────
 * A full-area image slider that replaces the static photo in the Hero section.
 * Slides flip with a 3D rotateY transition. The slider fills the container
 * so text behind it reads perfectly (opacity + overlay controlled here).
 */

const SLIDES = [
  { src: '/profile_full.png', label: 'Full Stack Engineer' },
  { src: '/profile.jpg',      label: 'Available for Work' },
  { src: '/profile.png',      label: 'Muhammad Naeem' },
];

const INTERVAL   = 4000;   // ms between slides
const FLIP_DUR   = 800;    // total flip animation (ms)

const HeroBgSlider = () => {
  const [current, setCurrent]   = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [next,    setNext]      = useState(1);
  const timerRef                = useRef(null);

  const advance = () => {
    const nxt = (current + 1) % SLIDES.length;
    setNext(nxt);
    setFlipping(true);
    setTimeout(() => {
      setCurrent(nxt);
      setFlipping(false);
    }, FLIP_DUR / 2);
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [current]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '520px',
        perspective: '1400px',
        borderRadius: '20px',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow behind the slider */}
      <div style={{
        position: 'absolute', inset: '-20px',
        background: 'radial-gradient(ellipse at center, rgba(34,211,238,0.18) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
        borderRadius: '50%',
      }} />

      {/* 3D flipping card */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: `transform ${FLIP_DUR}ms cubic-bezier(0.45,0.05,0.55,0.95)`,
          transform: flipping ? 'rotateY(-90deg) scale(0.96)' : 'rotateY(0deg) scale(1)',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(34,211,238,0.22)',
          boxShadow: '0 32px 72px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        }}
      >
        {/* Current image */}
        <img
          src={SLIDES[current].src}
          alt="Muhammad Naeem Kayani"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            display: 'block',
            borderRadius: '20px',
            opacity: 0.45,
            filter: 'blur(1px) grayscale(0.05)',
            userSelect: 'none',
          }}
        />

        {/* Bottom gradient overlay (name strip area) */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.4) 55%, transparent 100%)',
          padding: '28px 20px 20px',
          zIndex: 2,
        }}>
          <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: '#f1f5f9', marginBottom: '2px' }}>
            Muhammad Naeem Kayani
          </p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--accent)', margin: 0 }}>
            Full-Stack Software Engineer · CUST
          </p>
        </div>

        {/* Slide indicator dots */}
        <div style={{
          position: 'absolute', top: '14px', right: '14px',
          display: 'flex', gap: '5px', zIndex: 3,
        }}>
          {SLIDES.map((_, i) => (
            <div
              key={i}
              onClick={() => { clearInterval(timerRef.current); setCurrent(i); timerRef.current = setInterval(advance, INTERVAL); }}
              style={{
                width: i === current ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: i === current ? 'var(--accent)' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.35s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating badge — Available (left side) */}
      <div style={{
        position: 'absolute', left: '-20px', top: '48px',
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '8px 14px', borderRadius: '12px',
        background: 'var(--surface)', border: '1px solid rgba(34,197,94,0.3)',
        backdropFilter: 'blur(12px)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        zIndex: 20, pointerEvents: 'none',
      }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#22c55e' }}>Available</span>
      </div>

      {/* Floating badge — Fiverr */}
      <div style={{
        position: 'absolute', right: '-20px', bottom: '90px',
        padding: '8px 14px', borderRadius: '12px',
        background: 'var(--surface)', border: '1px solid rgba(34,211,238,0.22)',
        backdropFilter: 'blur(12px)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        zIndex: 20, pointerEvents: 'none',
      }}>
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: 'var(--accent)', margin: 0 }}>⭐ 5.0 on Fiverr</p>
      </div>
    </div>
  );
};

export default HeroBgSlider;
