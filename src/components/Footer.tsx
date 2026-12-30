'use client';

import { GithubLogo, LinkedinLogo, XLogo, EnvelopeSimple } from '@phosphor-icons/react';
import { personalData } from '@/lib/personal-data';

const links = [
  { label: 'GitHub', href: personalData.contact.github, Icon: GithubLogo },
  { label: 'LinkedIn', href: personalData.contact.linkedin, Icon: LinkedinLogo },
  { label: 'X', href: personalData.contact.twitter, Icon: XLogo },
  { label: 'Email', href: `mailto:${personalData.contact.email}`, Icon: EnvelopeSimple },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '40px 28px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
          &copy; {new Date().getFullYear()} Shivang Dwivedi
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="footer-link"
              style={{ display: 'flex', color: 'var(--text-muted)' }}
            >
              <Icon size={20} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
