import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorDot = useRef(null);
  const cursorRing = useRef(null);
  const isVisible = useRef(false);

  useEffect(() => {
    const dot = cursorDot.current;
    const ring = cursorRing.current;

    const moveCursor = (e) => {
      const { clientX: x, clientY: y } = e;

      if (!isVisible.current) {
        gsap.set([dot, ring], { opacity: 1 });
        isVisible.current = true;
      }

      // Dot follows instantly
      gsap.set(dot, { x: x - 4, y: y - 4 });

      // Ring follows with lag
      gsap.to(ring, {
        x: x - 16,
        y: y - 16,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.6, duration: 0.15 });
    };
    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.5)' });
    };

    // Magnetic effect on interactive elements
    const onEnterLink = () => {
      gsap.to(ring, { scale: 2.5, borderColor: 'rgba(0,229,255,0.6)', duration: 0.3 });
    };
    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(0,229,255,0.4)', duration: 0.3 });
    };

    const links = document.querySelectorAll('a, button, [data-cursor]');
    links.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink);
        el.removeEventListener('mouseleave', onLeaveLink);
      });
    };
  }, []);

  return (
    <>
      {/* Cursor dot */}
      <div
        ref={cursorDot}
        className="custom-cursor fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9998] mix-blend-difference"
        style={{ opacity: 0 }}
      />
      {/* Cursor ring */}
      <div
        ref={cursorRing}
        className="custom-cursor fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9997] border"
        style={{ opacity: 0, borderColor: 'rgba(0,229,255,0.4)' }}
      />
    </>
  );
};

export default CustomCursor;
