'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Layers, Calendar, MapPin } from 'lucide-react';
import { Project, ProjectCategory } from '@/lib/types/project';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectsSectionProps {
  projects: Project[];
  showAllLink?: boolean;
}

export function ProjectsSection({ projects, showAllLink = true }: ProjectsSectionProps) {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const CATEGORIES: { label: string; value: string }[] = [
    { label: t.projects.all, value: 'ALL' },
    { label: t.projects.residential, value: 'Residential' },
    { label: t.projects.commercial, value: 'Commercial' },
    { label: t.projects.industrial, value: 'Industrial' },
    { label: t.projects.renovation, value: 'Renovation' },
  ];

  const filteredProjects = projects.filter((proj) => {
    if (activeCategory === 'ALL') return true;
    return proj.category === activeCategory;
  });

  return (
    <section className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              02 / {t.projects.badge}
            </span>
            <h2 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.projects.heading}
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === cat.value
                    ? 'bg-gold text-obsidian border-gold font-bold shadow-md'
                    : 'bg-charcoal/60 text-concrete hover:text-offwhite border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col bg-charcoal border border-white/10 overflow-hidden hover:border-gold/60 transition-colors duration-500"
              >
                {/* Project Image Container */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden block"
                >
                  <Image
                    src={project.mainImage}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />

                  {/* Badges on Image */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-obsidian/80 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-wider text-gold">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-1 bg-gold text-obsidian font-mono text-[10px] font-bold uppercase tracking-wider">
                        FEATURED
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-4 text-xs font-mono text-concrete">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      {project.year}
                    </span>
                  </div>
                </Link>

                {/* Project Body */}
                <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <Link href={`/projects/${project.slug}`} className="group-hover:text-gold transition-colors">
                      <h3 className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tight text-offwhite">
                        {project.name}
                      </h3>
                    </Link>

                    <p className="font-sans text-sm text-concrete line-clamp-2 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Technical Specs Metric Bar */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between font-mono text-xs">
                    <div>
                      <span className="text-concrete block text-[10px]">{t.projects.area}</span>
                      <span className="text-offwhite font-bold">{project.area}</span>
                    </div>
                    <div>
                      <span className="text-concrete block text-[10px]">{t.projects.duration}</span>
                      <span className="text-offwhite">{project.duration}</span>
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="p-3 bg-obsidian border border-white/10 text-gold group-hover:bg-gold group-hover:text-obsidian transition-colors flex items-center gap-1"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Projects Archive Link */}
        {showAllLink && (
          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-gold hover:text-offwhite transition-colors pb-1 border-b border-gold/40 hover:border-offwhite"
            >
              <span>{t.projects.viewAll}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
