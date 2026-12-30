'use client';

import { motion, useInView } from 'framer-motion';
import { XLogo, ArrowUpRight } from '@phosphor-icons/react';
import { useRef } from 'react';
import { personalData } from '@/lib/personal-data';
import SectionReveal from './SectionReveal';

const X_HANDLE = personalData.contact.twitter.split('/').pop() ?? '';
const label = { fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 500, letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase' as const };

export default function WritingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const posts = [...personalData.writing].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <SectionReveal id="writing">
      <div ref={ref} style={{ maxWidth: '980px', margin: '0 auto', padding: '80px 28px' }}>

        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.15, color: 'var(--text-primary)', marginBottom: '16px' }}>
          <span style={{ color: 'var(--text-accent)' }}>Writing.</span>
        </motion.h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '44px', maxWidth: '560px' }}>
          Short posts on X about building systems. Longer pieces will be listed here.
        </p>

        <div className="writing-grid" style={{ display: 'grid', gridTemplateColumns: posts.length ? 'minmax(0, 1fr) minmax(0, 1fr)' : '1fr', gap: '20px', alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
            style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', borderRadius: '18px', padding: '22px', minHeight: '220px' }}>
            <XLogo size={22} color="var(--accent-primary)" aria-hidden />
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', lineHeight: 1.35, color: 'var(--text-primary)', margin: '16px 0 10px' }}>Posts on X</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '22px', maxWidth: '520px' }}>
              What I am building, from agentic systems to search, ads and audio AI.
            </p>
            <a href={personalData.contact.twitter} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '999px', border: '1px solid rgba(232, 163, 61, 0.35)', color: 'var(--text-accent)', fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
              Follow @{X_HANDLE} <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
          </motion.div>

          {posts.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {posts.map((post, i) => (
                <motion.a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 + i * 0.06, duration: 0.45 }}
                  style={{ display: 'block', padding: '22px 24px', borderRadius: '14px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', textDecoration: 'none' }}>
                  <span style={{ ...label, display: 'block', marginBottom: '8px' }}>{post.platform}, {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '20px', lineHeight: 1.3, color: 'var(--text-primary)', display: 'block' }}>{post.title}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '14.5px', lineHeight: 1.65, color: 'var(--text-muted)', display: 'block', marginTop: '8px' }}>{post.summary}</span>
                </motion.a>
              ))}
            </div>
          )}
        </div>

        <style>{`@media (max-width: 760px) { .writing-grid { grid-template-columns: 1fr !important; } }`}</style>
      </div>
    </SectionReveal>
  );
}
