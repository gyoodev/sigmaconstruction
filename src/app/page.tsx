import React from 'react';
import {
  getPublishedProjects,
  getPublishedServices,
  getContentSection,
} from '@/lib/firebase/firestore';
import {
  INITIAL_HERO_CONTENT,
  INITIAL_INTRO_CONTENT,
  INITIAL_STATS,
  INITIAL_PROCESS_STAGES,
  INITIAL_TECH_HIGHLIGHTS,
  INITIAL_CTA_CONTENT,
} from '@/lib/initial-data';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { BentoStatsSection } from '@/components/sections/BentoStatsSection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { CTASection } from '@/components/sections/CTASection';

export const revalidate = 60; // Revalidate every minute

export default async function HomePage() {
  const [
    projects,
    services,
    heroContent,
    introContent,
    stats,
    processStages,
    techHighlights,
    ctaContent,
  ] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    getContentSection('hero', INITIAL_HERO_CONTENT),
    getContentSection('intro', INITIAL_INTRO_CONTENT),
    getContentSection('stats', INITIAL_STATS),
    getContentSection('process', INITIAL_PROCESS_STAGES),
    getContentSection('technology', INITIAL_TECH_HIGHLIGHTS),
    getContentSection('cta', INITIAL_CTA_CONTENT),
  ]);

  return (
    <div className="flex flex-col w-full bg-obsidian">
      {/* 1. Hero with 3D Architectural Experience & HUD */}
      <HeroSection content={heroContent} />

      {/* 2. Introduction & Architectural Discipline */}
      <IntroSection content={introContent} />

      {/* 3. Selected Projects Showcase */}
      <ProjectsSection projects={projects.slice(0, 4)} />

      {/* 4. Disciplines & Services Interactive Vertical List */}
      <ServicesSection services={services} />

      {/* 5. 5-Stage Precision Process */}
      <ProcessSection stages={processStages} />

      {/* 6. Why Sigma Bento Stats & Pillars */}
      <BentoStatsSection stats={stats} />

      {/* 7. Technology & 3D BIM Section */}
      <TechnologySection highlights={techHighlights} />

      {/* 8. Full-screen Dramatic Call-to-Action */}
      <CTASection content={ctaContent} />
    </div>
  );
}
