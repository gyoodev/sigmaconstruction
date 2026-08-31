'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Maximize2,
  Share2,
  Sparkles,
  Layers,
  ArrowRight,
  Shield,
  Cpu,
} from 'lucide-react';
import { Project } from '@/lib/types/project';
import { Lightbox } from '@/components/ui/Lightbox';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectDetailClientProps {
  project: Project;
  allProjects?: Project[];
  prevProject?: Project | null;
  nextProject?: Project | null;
}

export function ProjectDetailClient({
  project,
  allProjects = [],
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const { t, language } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ id: '1', url: project.mainImage, caption: project.name }];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-obsidian text-offwhite pt-24 pb-32">
      {/* Lightbox for High-Res Inspection */}
      <Lightbox
        isOpen={lightboxOpen}
        images={galleryImages}
        initialIndex={lightboxIndex}
        currentIndex={lightboxIndex}
        onNavigate={(idx) => setLightboxIndex(idx)}
        onClose={() => setLightboxOpen(false)}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Top Breadcrumb Bar */}
        <div className="flex items-center justify-between py-6 border-b border-white/10 mb-8 font-mono text-xs text-concrete">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projects.backToProjects}</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 bg-gold/10 border border-gold/30 text-gold uppercase text-[10px]">
              {project.projectNumber}
            </span>
            <span className="hidden sm:inline-block text-concrete/40">|</span>
            <span className="hidden sm:inline-block text-offwhite uppercase">{project.category}</span>
          </div>
        </div>

        {/* Project Hero Header */}
        <div className="space-y-4 mb-12">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-concrete">
            <span className="flex items-center gap-1.5 text-gold">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-offwhite leading-[0.95]">
            {project.name}
          </h1>

          <p className="font-sans text-lg sm:text-xl text-concrete font-light max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Massive Main Feature Image */}
        <div className="relative aspect-[16/9] w-full bg-charcoal border border-white/10 overflow-hidden mb-16 group">
          <Image
            src={project.mainImage}
            alt={project.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent pointer-events-none" />

          {/* Interactive Lightbox Button */}
          <button
            onClick={() => openLightbox(0)}
            className="absolute bottom-6 right-6 px-4 py-2.5 bg-obsidian/90 hover:bg-gold hover:text-obsidian text-offwhite font-mono text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2 backdrop-blur-md"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{t.projects.fullscreen}</span>
          </button>
        </div>

        {/* 4-Stat Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 bg-charcoal/60 border border-white/10 mb-16">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-concrete uppercase tracking-wider block">
              {t.projects.area}
            </span>
            <span className="font-sans text-xl sm:text-2xl font-bold text-offwhite">
              {project.area}
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-[10px] text-concrete uppercase tracking-wider block">
              {t.projects.duration}
            </span>
            <span className="font-sans text-xl sm:text-2xl font-bold text-offwhite">
              {project.duration}
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-[10px] text-concrete uppercase tracking-wider block">
              {t.projects.team}
            </span>
            <span className="font-sans text-xl sm:text-2xl font-bold text-gold">
              {project.teamSize}
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-[10px] text-concrete uppercase tracking-wider block">
              {t.projects.status}
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-emerald-400">
              {project.status === 'PUBLISHED' ? (language === 'bg' ? 'ЗАВЪРШЕН' : 'COMPLETED') : project.status}
            </span>
          </div>
        </div>

        {/* Narrative & Technical Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Narrative Column */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-gold border-b border-white/10 pb-3">
              {t.projects.specsHeader}
            </h2>
            <div className="font-sans text-base sm:text-lg text-concrete font-light leading-relaxed whitespace-pre-line space-y-4">
              {project.description}
            </div>

            {/* Technologies Applied */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="pt-8 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  <span>{t.projects.techApplied}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-charcoal border border-white/10 font-mono text-xs text-offwhite"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Materials Palette */}
            {project.materials && project.materials.length > 0 && (
              <div className="pt-6 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>{t.projects.materialsPalette}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.materials.map((mat) => (
                    <span
                      key={mat}
                      className="px-3 py-1.5 bg-obsidian border border-white/10 font-mono text-xs text-concrete"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Credits & Stakeholders Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-charcoal border border-white/10 space-y-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gold border-b border-white/10 pb-3">
                {t.projects.credits}
              </h3>

              {project.architect && (
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-concrete block uppercase">
                    {t.projects.architect}
                  </span>
                  <span className="font-sans text-sm font-bold text-offwhite">
                    {project.architect}
                  </span>
                </div>
              )}

              {project.engineer && (
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-concrete block uppercase">
                    {t.projects.engineer}
                  </span>
                  <span className="font-sans text-sm font-bold text-offwhite">
                    {project.engineer}
                  </span>
                </div>
              )}

              {project.constructionManager && (
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-concrete block uppercase">
                    {t.projects.manager}
                  </span>
                  <span className="font-sans text-sm font-bold text-offwhite">
                    {project.constructionManager}
                  </span>
                </div>
              )}

              {project.client && (
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-concrete block uppercase">
                    {t.projects.client}
                  </span>
                  <span className="font-sans text-sm text-concrete">
                    {project.client}
                  </span>
                </div>
              )}

              <div className="pt-4 border-t border-white/10">
                <Link
                  href="/contact"
                  className="w-full py-3 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider text-center block transition-colors"
                >
                  {t.projects.inquireSimilar}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* High-Resolution Photo Gallery Grid */}
        {galleryImages.length > 0 && (
          <div className="space-y-6 border-t border-white/10 pt-16">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">
                {t.projects.gallery} ({galleryImages.length})
              </h2>
              <span className="font-mono text-[10px] text-concrete">
                {t.projects.galleryHint}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryImages.map((img, idx) => (
                <button
                  key={img.id || idx}
                  onClick={() => openLightbox(idx)}
                  className="relative aspect-[16/10] bg-charcoal border border-white/10 overflow-hidden group text-left cursor-pointer"
                >
                  <Image
                    src={img.url}
                    alt={img.caption || project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                    <Maximize2 className="w-5 h-5 text-gold self-end" />
                    <span className="font-mono text-xs text-offwhite truncate">
                      {img.caption || `Figure ${idx + 1}`}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Next / Previous Project Navigation */}
        {(prevProject || nextProject) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-12 mt-16 font-mono text-xs">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="p-6 bg-charcoal/60 border border-white/10 hover:border-gold/50 transition-colors flex items-center gap-4 group"
              >
                <ArrowLeft className="w-5 h-5 text-gold transition-transform group-hover:-translate-x-1" />
                <div className="space-y-1">
                  <span className="text-[10px] text-concrete uppercase block">PREVIOUS PROJECT</span>
                  <span className="font-sans text-sm font-bold text-offwhite uppercase block group-hover:text-gold transition-colors">
                    {prevProject.name}
                  </span>
                </div>
              </Link>
            ) : <div />}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="p-6 bg-charcoal/60 border border-white/10 hover:border-gold/50 transition-colors flex items-center justify-between text-right group sm:col-start-2"
              >
                <div className="space-y-1">
                  <span className="text-[10px] text-concrete uppercase block">NEXT PROJECT</span>
                  <span className="font-sans text-sm font-bold text-offwhite uppercase block group-hover:text-gold transition-colors">
                    {nextProject.name}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            ) : <div />}
          </div>
        )}
      </div>
    </div>
  );
}
