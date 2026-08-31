import React from 'react';
import { Metadata } from 'next';
import { getPublishedProjects } from '@/lib/firebase/firestore';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CTASection } from '@/components/sections/CTASection';
import { INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { Layers, ShieldCheck, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Selected Architectural Projects | Sigma Construction',
  description: 'Explore our portfolio of landmark residential villas, commercial high-rise towers, and industrial logistics facilities built across Southeast Europe.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Archive Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            PORTFOLIO ARCHIVE / 2024 — 2026
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            SELECTED PROJECTS
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            Every structure in our portfolio is a testament to structural calculus, seamless MEP integration, and craftsmanship that endures.
          </p>
        </div>

        {/* Portfolio Key Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10 mt-12 font-mono text-xs">
          <div>
            <span className="text-concrete block">TOTAL BUILT AREA:</span>
            <span className="text-xl font-bold text-offwhite">180,000+ m²</span>
          </div>
          <div>
            <span className="text-concrete block">SEISMIC ZONE:</span>
            <span className="text-xl font-bold text-gold">EUROCODE 8</span>
          </div>
          <div>
            <span className="text-concrete block">QUALITY STANDARD:</span>
            <span className="text-xl font-bold text-offwhite">ISO 9001:2015</span>
          </div>
          <div>
            <span className="text-concrete block">BIM LIFECYCLE:</span>
            <span className="text-xl font-bold text-emerald-400">100% 4D INTEGRATED</span>
          </div>
        </div>
      </div>

      {/* Projects Showcase Grid */}
      <ProjectsSection projects={projects} showAllLink={false} />

      {/* Bottom CTA */}
      <CTASection content={INITIAL_CTA_CONTENT} />
    </div>
  );
}
