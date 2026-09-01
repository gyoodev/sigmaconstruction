import React from 'react';
import {
  getPublishedProjects,
  getPublishedServices,
  getContentSection,
} from '@/lib/firebase/firestore';
import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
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

  const safeProjects = Array.isArray(projects) && projects.length > 0 ? projects : INITIAL_PROJECTS;
  const safeServices = Array.isArray(services) && services.length > 0 ? services : INITIAL_SERVICES;
  const safeStats = Array.isArray(stats) && stats.length > 0 ? stats : INITIAL_STATS;
  const safeProcess = Array.isArray(processStages) && processStages.length > 0 ? processStages : INITIAL_PROCESS_STAGES;
  const safeTech = Array.isArray(techHighlights) && techHighlights.length > 0 ? techHighlights : INITIAL_TECH_HIGHLIGHTS;
  const safeHero = heroContent && typeof heroContent === 'object' ? heroContent : INITIAL_HERO_CONTENT;
  const safeIntro = introContent && typeof introContent === 'object' ? introContent : INITIAL_INTRO_CONTENT;
  const safeCta = ctaContent && typeof ctaContent === 'object' ? ctaContent : INITIAL_CTA_CONTENT;

  return (
    <div className="flex flex-col w-full bg-obsidian">
      {/* 1. Hero with 3D Architectural Experience & HUD */}
      <HeroSection content={safeHero} />

      {/* 2. Introduction & Architectural Discipline */}
      <IntroSection content={safeIntro} />

      {/* 3. Selected Projects Showcase */}
      <ProjectsSection projects={safeProjects.slice(0, 4)} />

      {/* 4. Disciplines & Services Interactive Vertical List */}
      <ServicesSection services={safeServices} />

      {/* 5. 5-Stage Precision Process */}
      <ProcessSection stages={safeProcess} />

      {/* 6. Why Sigma Bento Stats & Pillars */}
      <BentoStatsSection stats={safeStats} />

      {/* 7. Technology & 3D BIM Section */}
      <TechnologySection highlights={safeTech} />

      {/* 8. Full-screen Dramatic Call-to-Action */}
      <CTASection content={safeCta} />
    </div>
  );
}
