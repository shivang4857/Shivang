'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { personalData } from '@/lib/personal-data';
import SectionReveal from './SectionReveal';

export default function NowBuildingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const items = personalData.building;
  if (!items.length) return null;

  return (
    <SectionReveal id="building">
      <div ref={ref} style={{ maxWidth: '980px', margin: '0 auto', padding: '80px 28px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '36px' }}>
          Currently <span style={{ color: 'var(--text-accent)' }}>building.</span>
        </h2>

        <div className="building-grid">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`spot building-card${i === 0 ? ' building-card-lead' : ''}`}
            >
              <span className="live-pill"><span className="live-dot" />{item.status}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: i === 0 ? 'clamp(28px, 3.4vw, 40px)' : '24px', fontWeight: 500, color: 'var(--text-primary)', margin: '18px 0 10px' }}>{item.title}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15.5px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0, maxWidth: '460px' }}>{item.summary}</p>
              {item.href && (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="pill-link" style={{ marginTop: '22px' }}>
                  {item.href.replace(/^https?:\/\//, '')} <ArrowUpRight size={14} weight="bold" aria-hidden />
                </a>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px' }}>
                {item.tags.map((t) => (
                  <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', padding: '5px 10px', borderRadius: '8px', border: '1px solid var(--border-default)' }}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
