'use client';

import { useCallback } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import NowBuildingSection from '@/components/NowBuildingSection';
import ToolsMarquee from '@/components/ToolsMarquee';
import Effects from '@/components/Effects';
import ApproachSection from '@/components/ApproachSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import WritingSection from '@/components/WritingSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollProvider from '@/components/ScrollProvider';
import { smoothScrollTo } from '@/lib/scroll';

export default function Home() {
  const handleAskClick = useCallback(() => {
    smoothScrollTo(0, 0);
    setTimeout(() => {
      const input = document.querySelector<HTMLInputElement>('input[data-chat-input="true"]');
      input?.focus();
    }, 600);
  }, []);

  return (
    <main style={{ minHeight: '100dvh', background: 'var(--bg-primary)' }}>
      <ScrollProvider />
      <Effects />
      <Header onAskClick={handleAskClick} />
      <HeroSection />
      <ToolsMarquee />
      <AboutSection />
      <NowBuildingSection />
      <ExperienceSection />
      <ProjectsSection />
      <ApproachSection />
      <WritingSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
