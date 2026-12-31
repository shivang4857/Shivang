import { personalData as d } from './personal-data';
import { SITE_URL, SITE_DESCRIPTION } from './constants';

const link = (label: string, href: string) => `- [${label}](${href})`;
const home = SITE_URL || '';

// llms.txt: short, link-first summary for AI agents (https://llmstxt.org).
export function buildLlmsTxt(): string {
  return [
    `# ${d.name}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `${d.title}. ${d.tagline}`,
    '',
    '## Pages',
    link('Portfolio', home || '/'),
    link('Full text version for LLMs', `${home}/llms-full.txt`),
    '',
    '## Profiles',
    link('GitHub', d.contact.github),
    link('LinkedIn', d.contact.linkedin),
    link('X', d.contact.twitter),
    link('dev.to', `https://dev.to/${d.devto}`),
    '',
    '## Contact',
    `- Email: ${d.contact.email}`,
    '',
  ].join('\n');
}

// llms-full.txt: the same facts the site shows, as one plain-text document.
export function buildLlmsFull(): string {
  const exp = d.experience.map((e) => `### ${e.role}, ${e.company} (${e.period})\n${e.description}\n${e.achievements.map((a) => `- ${a}`).join('\n')}`).join('\n\n');
  const proj = d.projects.map((p) => `### ${p.title} (${p.year})\n${p.tagline}\n${p.description}\nStack: ${p.tech.join(', ')}`).join('\n\n');
  const edu = d.education.map((e) => `- ${e.degree}, ${e.institution} (${e.period})`).join('\n');
  const skills = Object.entries(d.skills).map(([k, v]) => `- ${k}: ${v.join(', ')}`).join('\n');
  return [
    `# ${d.name}`, '', `> ${SITE_DESCRIPTION}`, '', d.title, '',
    '## About', d.about.long, '',
    '## Experience', exp, '',
    '## Projects', proj, '',
    '## Currently building', d.building.map((b) => `- ${b.title}: ${b.summary}${b.href ? ` (${b.href})` : ''}`).join('\n'), '',
    '## Skills', skills, '',
    '## Education', edu, '',
    '## How I work', d.meta.workStyle, d.meta.values.map((v) => `- ${v}`).join('\n'), '',
    '## Links', `- Site: ${home || '/'}`, `- GitHub: ${d.contact.github}`, `- LinkedIn: ${d.contact.linkedin}`, `- X: ${d.contact.twitter}`, `- dev.to: https://dev.to/${d.devto}`, `- Email: ${d.contact.email}`, '',
  ].join('\n');
}
