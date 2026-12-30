'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, GithubLogo, LinkedinLogo, XLogo, FileText, EnvelopeSimple } from '@phosphor-icons/react';
import { personalData } from '@/lib/personal-data';
import SectionReveal from './SectionReveal';
import { CV_URL } from '@/lib/constants';

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

const secondary = [
  { label: 'GitHub', href: personalData.contact.github, value: strip(personalData.contact.github), Icon: GithubLogo },
  { label: 'LinkedIn', href: personalData.contact.linkedin, value: strip(personalData.contact.linkedin), Icon: LinkedinLogo },
  { label: 'X', href: personalData.contact.twitter, value: strip(personalData.contact.twitter), Icon: XLogo },
  { label: 'CV', href: CV_URL, value: 'Download as PDF', Icon: FileText },
];

const card = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px',
  padding: '22px 26px', borderRadius: '14px', textDecoration: 'none',
  border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)',
} as const;

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <SectionReveal id="contact">
      <div ref={ref} style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 28px' }}>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '16px' }}
        >
          Get in <span style={{ color: 'var(--text-accent)' }}>touch.</span>
        </motion.h2>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '520px' }}>
          Email is the fastest way. The assistant at the top can answer questions about my work first.
        </p>

        <motion.a
          href={`mailto:${personalData.contact.email}`}
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="contact-card contact-card-primary spot"
          style={{ ...card, marginBottom: '16px', borderColor: 'rgba(232, 163, 61, 0.28)' }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <EnvelopeSimple size={22} color="var(--accent-primary)" aria-hidden />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 500, color: 'var(--text-primary)' }}>
              {personalData.contact.email}
            </span>
          </span>
          <ArrowUpRight size={18} color="var(--text-muted)" aria-hidden />
        </motion.a>

        <div className="contact-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          {secondary.map(({ label, href, value, Icon }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.16 + i * 0.05, duration: 0.4 }}
              className="contact-card spot"
              style={card}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                <Icon size={20} color="var(--accent-primary)" aria-hidden />
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' }}>{label}</span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</span>
                </span>
              </span>
              <ArrowUpRight size={16} color="var(--text-muted)" aria-hidden />
            </motion.a>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
