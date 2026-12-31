'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

// Highlighter sweep behind a phrase when it scrolls into view. Draws attention to the one thing worth reading.
export default function Mark({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const reduce = useReducedMotion();
  return (
    <span ref={ref} style={{ position: 'relative', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
      <motion.span
        aria-hidden
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={{ scaleX: inView ? 1 : reduce ? 1 : 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'absolute', left: -3, right: -3, bottom: 1, height: '42%', background: 'rgba(232, 163, 61, 0.28)', transformOrigin: '0 50%', zIndex: 0, borderRadius: 2 }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
}
