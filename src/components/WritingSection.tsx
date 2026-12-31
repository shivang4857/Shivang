'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { XLogo, ArrowUpRight, Article } from '@phosphor-icons/react';
import { personalData } from '@/lib/personal-data';
import SectionReveal from './SectionReveal';

interface Post { title: string; url: string; date: string; platform: string; summary: string; cover?: string | null; minutes?: number; tags?: string[] }
interface DevtoArticle { title: string; url: string; published_at: string; description: string; cover_image: string | null; reading_time_minutes: number; tag_list: string[] }

const X_HANDLE = personalData.contact.twitter.split('/').pop() ?? '';
const DEVTO_PROFILE = `https://dev.to/${personalData.devto}`;
const clean = (t: string) => t.replace(/\s*[\u2014\u2013]\s*/g, ', ');
const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function WritingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [devto, setDevto] = useState<Post[] | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://dev.to/api/articles?username=${personalData.devto}&per_page=6`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((items: DevtoArticle[]) =>
        setDevto(items.map((a) => ({ title: clean(a.title), url: a.url, date: a.published_at, platform: 'dev.to', summary: clean(a.description), cover: a.cover_image, minutes: a.reading_time_minutes, tags: a.tag_list })))
      )
      .catch((e) => { if (e.name !== 'AbortError') setDevto([]); });
    return () => ctrl.abort();
  }, []);

  const posts: Post[] = [...(devto ?? []), ...personalData.writing].sort((a, b) => b.date.localeCompare(a.date));
  const loading = devto === null;

  return (
    <SectionReveal id="writing">
      <div ref={ref} style={{ maxWidth: '980px', margin: '0 auto', padding: '80px 28px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 500, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '16px' }}>
          <span style={{ color: 'var(--text-accent)' }}>Writing.</span>
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-muted)', marginBottom: '36px', maxWidth: '560px' }}>
          Blog posts from dev.to and short notes on X.
        </p>

        {loading && (
          <div className="writing-posts" aria-hidden>
            {[0, 1].map((i) => <div key={i} className="post-skeleton" />)}
          </div>
        )}

        {!loading && posts.length > 0 && (
          <div className="writing-posts">
            {posts.map((post, i) => (
              <motion.a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.45 }}
                className="spot post-card"
              >
                {post.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.cover} alt="" loading="lazy" className="post-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                )}
                <div style={{ padding: '22px 24px 24px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
                    {post.platform}, {fmt(post.date)}{post.minutes ? `, ${post.minutes} min read` : ''}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 500, lineHeight: 1.3, color: 'var(--text-primary)', margin: '10px 0 8px' }}>{post.title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '14.5px', lineHeight: 1.65, color: 'var(--text-muted)', margin: 0 }}>{post.summary}</p>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <a href={DEVTO_PROFILE} target="_blank" rel="noopener noreferrer" className="spot post-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px 26px', marginBottom: '16px' }}>
            <Article size={26} color="var(--accent-primary)" aria-hidden />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '15.5px', color: 'var(--text-secondary)' }}>
              First posts are on the way. Follow along on dev.to.
            </span>
            <ArrowUpRight size={16} color="var(--text-muted)" aria-hidden style={{ marginLeft: 'auto' }} />
          </a>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
          <a href={DEVTO_PROFILE} target="_blank" rel="noopener noreferrer" className="pill-link">All posts on dev.to <ArrowUpRight size={14} weight="bold" aria-hidden /></a>
          <a href={personalData.contact.twitter} target="_blank" rel="noopener noreferrer" className="pill-link"><XLogo size={14} aria-hidden /> @{X_HANDLE} <ArrowUpRight size={14} weight="bold" aria-hidden /></a>
        </div>
      </div>
    </SectionReveal>
  );
}
