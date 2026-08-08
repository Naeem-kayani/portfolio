import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ isLoaded }) => {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);
  const progressBarRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Animate progress bar from 0 to 100
    gsap.to(progressBarRef.current, {
      width: '100%',
      duration: 2.4,
      ease: 'power2.inOut',
    });

    // Count up text
    const counter = { val: 0 };
    gsap.to(counter, {
      val: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (progressRef.current) {
          progressRef.current.textContent = Math.round(counter.val) + '%';
        }
      },
    });
  }, []);

  useEffect(() => {
    if (isLoaded && loaderRef.current) {
      gsap.to(loaderRef.current, {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        delay: 0.2,
      });
    }
  }, [isLoaded]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: '#030810' }}
    >
      {/* Logo */}
      <div className="mb-12 text-center">
        <p className="font-mono text-accent text-xs tracking-[0.4em] uppercase mb-3 opacity-60">Initializing</p>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-primary tracking-tight">
          NAEEM<span className="text-accent">.</span>
        </h1>
        <p className="font-mono text-muted-light text-xs tracking-[0.3em] uppercase mt-2">Portfolio v1.0</p>
      </div>

      {/* Progress Bar */}
      <div className="w-48 md:w-64 h-px bg-surface-alt relative">
        <div
          ref={progressBarRef}
          className="h-full bg-accent absolute top-0 left-0"
          style={{ width: '0%', boxShadow: '0 0 10px rgba(0,229,255,0.8)' }}
        />
      </div>
      <p ref={progressRef} className="font-mono text-accent text-xs mt-4">0%</p>

      {/* Bottom label */}
      <div className="absolute bottom-8 font-mono text-muted text-xs tracking-widest">
        FULL-STACK SOFTWARE ENGINEER
      </div>
    </div>
  );
};

export default Preloader;
