'use client';

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';

// Scroll progress: shows where you are on a long page (state feedback).
// Spotlight: cards with .spot get a cursor-following border glow. One delegated listener, CSS vars only, no React state.
export default function Effects() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, [reduce]);

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'var(--accent-primary)', transformOrigin: '0 50%', zIndex: 200 }}
    />
  );
}
