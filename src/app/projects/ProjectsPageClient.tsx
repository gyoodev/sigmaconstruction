'use client';

import React from 'react';
import { Project } from '@/lib/types/project';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CTASection } from '@/components/sections/CTASection';
import { INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { Layers } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectsPageClientProps {
  projects: Project[];
}

export function ProjectsPageClient({ projects }: ProjectsPageClientProps) {
  const { t } = useLanguage();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Archive Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            {t.projects.archiveHeader}
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            {t.projects.archiveTitle}
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            {t.projects.archiveDesc}
          </p>
        </div>
      </div>

      {/* Projects Showcase Grid */}
      <ProjectsSection projects={projects} showAllLink={false} />

      {/* Bottom CTA */}
      <CTASection content={INITIAL_CTA_CONTENT} />
    </div>
  );
}
