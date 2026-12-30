'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '@/lib/personal-data';
import useEnhancedMotion from '@/hooks/useEnhancedMotion';
import SectionReveal from './SectionReveal';
import Mark from './Mark';

function Highlighted({ text, phrases }: { text: string; phrases: string[] }) {
  const parts = text.split(new RegExp(`(${phrases.join('|')})`));
  return <>{parts.map((part, i) => (phrases.includes(part) ? <Mark key={i}>{part}</Mark> : part))}</>;
}

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const ref = useRef(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [expanded, setExpanded] = useState(false);
  const enhancedMotion = useEnhancedMotion();

  useEffect(() => {
    if (!enhancedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: ref.current,
        start: 'top 82%',
        end: 'bottom top',
        scrub: 0.45,
      };

      if (headingRef.current) {
        gsap.fromTo(headingRef.current, { y: 0 }, { y: -32, ease: 'none', scrollTrigger: trigger });
      }
      if (bodyRef.current) {
        gsap.fromTo(bodyRef.current, { y: 12 }, { y: -10, ease: 'none', scrollTrigger: trigger });
      }
      if (philosophyRef.current) {
        gsap.fromTo(philosophyRef.current, { y: 26 }, { y: -18, ease: 'none', scrollTrigger: trigger });
      }
    }, ref);

    return () => ctx.revert();
  }, [enhancedMotion]);

  return (
    <SectionReveal id="about">
      <div ref={ref} style={{ maxWidth: '720px', margin: '0 auto', padding: '120px 28px 80px' }}>

        <motion.h2
          ref={headingRef}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--text-primary)', marginBottom: '44px' }}
        >
          About <span style={{ color: 'var(--text-accent)' }}>me.</span>
        </motion.h2>

        <motion.p
          ref={bodyRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: '17px', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '24px' }}
        >
          <Highlighted text={personalData.about.short} phrases={['production-grade systems', 'ten engineers']} />
        </motion.p>

        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ overflow: 'hidden' }}
        >
          <div style={{ paddingTop: '8px' }}>
            {personalData.about.long.split('\n\n').map((para, i) => (
              <p key={i} style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '18px' }}>
                {para}
              </p>
            ))}
          </div>
        </motion.div>

        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'var(--text-accent)', marginBottom: '52px',
          }}
        >
          {expanded ? 'Collapse' : 'Read more'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ display: 'inline-block' }}>
            <CaretDown size={14} weight="bold" aria-hidden />
          </motion.span>
        </button>

        <motion.div
          ref={philosophyRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{
            padding: '32px',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
            marginBottom: '44px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--accent-primary)' }}>&ldquo;</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 500, letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase' as const }}>Philosophy</span>
          </div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '18px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            {personalData.about.philosophy}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{ marginTop: '56px', paddingTop: '28px', borderTop: '1px solid var(--border-subtle)' }}
        >
          {personalData.education.map((edu) => (
            <div key={edu.degree} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px 24px' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>{edu.degree}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', margin: '2px 0 0' }}>{edu.institution}</p>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>{edu.period}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
