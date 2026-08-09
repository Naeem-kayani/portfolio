import React, { useState, useEffect, useRef } from 'react';

/**
 * AboutBgSlider
 * ──────────────
 * A full-section background slider that cycles through portrait images
 * with a 3D "page-flip" (rotateY) transition. Opacity is kept very low
 * so it acts as a decorative backdrop and NEVER interferes with foreground text.
 */

const SLIDES = [
  '/profile.jpg',
  '/profile_full.png',
  '/profile.png',
];

// How long each slide is visible (ms)
const INTERVAL_MS = 4000;
// Flip duration matches the CSS transition-duration below
const FLIP_DURATION_MS = 900;

const AboutBgSlider = () => {
  const [current, setCurrent] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const timerRef = useRef(null);

  const advance = () => {
    setFlipping(true);
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
      setFlipping(false);
    }, FLIP_DURATION_MS / 2); // swap image at mid-flip (invisible point)
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, INTERVAL_MS);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Dark overlay so text is always readable */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--bg)',
          opacity: 0.82,
          zIndex: 2,
        }}
      />

      {/* The flipping image panel */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: '1200px',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transition: `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.4,0.2,0.2,1)`,
            transform: flipping ? 'rotateY(-90deg)' : 'rotateY(0deg)',
          }}
        >
          <img
            src={SLIDES[current]}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
              opacity: 0.55,
              filter: 'blur(2px) grayscale(0.3)',
              userSelect: 'none',
              WebkitUserSelect: 'none',
            }}
          />
        </div>
      </div>

      {/* Subtle vignette to blend edges */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 80% at 50% 50%, transparent 30%, var(--bg) 100%)',
          zIndex: 3,
        }}
      />
    </div>
  );
};

export default AboutBgSlider;
