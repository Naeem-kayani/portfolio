import { useEffect } from 'react';

/**
 * useTilt — adds mouse-tracking 3D tilt to all elements with .tilt-card class
 * Creates the premium card-depth effect seen on premium landing pages
 */
const useTilt = (selector = '.tilt-card') => {
  useEffect(() => {
    const cards = document.querySelectorAll(selector);

    const handleMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const maxTilt = 10;
      card.style.transform = `perspective(800px) rotateY(${dx * maxTilt}deg) rotateX(${-dy * maxTilt}deg) scale3d(1.03,1.03,1.03)`;
    };

    const handleLeave = (card) => {
      card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
    };

    const listeners = [];
    cards.forEach(card => {
      const move  = (e) => handleMove(e, card);
      const leave = ()  => handleLeave(card);
      card.addEventListener('mousemove', move);
      card.addEventListener('mouseleave', leave);
      listeners.push({ card, move, leave });
    });

    return () => {
      listeners.forEach(({ card, move, leave }) => {
        card.removeEventListener('mousemove', move);
        card.removeEventListener('mouseleave', leave);
      });
    };
  }, [selector]);
};

export default useTilt;
