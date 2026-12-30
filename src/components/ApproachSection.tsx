'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { personalData } from '@/lib/personal-data';
import SectionReveal from './SectionReveal';

export default function ApproachSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionReveal id="approach">
      <div ref={ref} className="approach-grid" style={{ maxWidth: '980px', margin: '0 auto', padding: '80px 28px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '20px' }}>
            How I <span style={{ color: 'var(--text-accent)' }}>work.</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-muted)', maxWidth: '380px' }}>
            {personalData.meta.workStyle}
          </p>
        </div>

        <div>
          {personalData.meta.values.map((value, i) => (
            <motion.p
              key={value}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.6vw, 30px)', fontWeight: 500, letterSpacing: '-0.02em',
                color: 'var(--text-primary)', margin: 0, padding: '22px 0',
                borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              {value}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
