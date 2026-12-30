import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';

// Search and AI crawlers are explicitly welcome (GEO). Only the chat API is off limits.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
    ],
    ...(SITE_URL && { sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL }),
  };
}
