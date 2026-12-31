import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { personalData as d } from "@/lib/personal-data";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/constants";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: d.name,
      jobTitle: d.title,
      description: SITE_DESCRIPTION,
      url: SITE_URL || undefined,
      email: `mailto:${d.contact.email}`,
      sameAs: [d.contact.github, d.contact.linkedin, d.contact.twitter, `https://dev.to/${d.devto}`],
      knowsAbout: d.meta.interests,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Panjab University' },
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: d.name, url: SITE_URL || undefined, description: SITE_DESCRIPTION, inLanguage: 'en', publisher: { '@id': `${SITE_URL}/#person` } },
    { '@type': 'ProfilePage', name: SITE_TITLE, url: SITE_URL || undefined, mainEntity: { '@id': `${SITE_URL}/#person` } },
  ],
};

export const metadata: Metadata = {
  ...(SITE_URL && { metadataBase: new URL(SITE_URL) }),
  title: { default: SITE_TITLE, template: '%s | Shivang Dwivedi' },
  description: SITE_DESCRIPTION,
  applicationName: 'Shivang Dwivedi',
  authors: [{ name: d.name, url: SITE_URL || undefined }],
  creator: d.name,
  keywords: ['Shivang Dwivedi', 'software engineer', 'AI engineer', 'search', 'distributed systems', 'cloud infrastructure', 'agentic systems', 'portfolio'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, type: 'profile', siteName: 'Shivang Dwivedi', locale: 'en_US', url: '/' },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
