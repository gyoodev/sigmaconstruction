'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BimDiagram3D } from '../3d/BimDiagram3D';
import { TechHighlight } from '@/lib/types/content';
import { Cpu, Layers, Activity, Eye, ShieldCheck, Box } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TechnologySectionProps {
  highlights?: TechHighlight[];
}

export function TechnologySection({ highlights }: TechnologySectionProps) {
  const { t, language } = useLanguage();

  return (
    <section className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              06 / {t.tech.badge}
            </span>
            <h2 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.tech.heading}
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-950/40 px-3 py-1.5 border border-emerald-800/40">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.tech.bimCert}</span>
          </div>
        </div>

        {/* 3D BIM Canvas & Tech Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Cols: Interactive 3D BIM Structural Breakdown */}
          <div className="lg:col-span-7 relative h-[480px] sm:h-[540px] bg-charcoal border border-white/10 overflow-hidden shadow-2xl">
            <div className="absolute top-4 left-4 z-10 font-mono text-[10px] uppercase bg-obsidian/80 backdrop-blur-md px-3 py-1 text-gold border border-white/10 flex items-center gap-2">
              <Box className="w-3 h-3" />
              <span>{t.tech.matrixTitle}</span>
            </div>

            <div className="absolute top-4 right-4 z-10 font-mono text-[10px] text-concrete bg-obsidian/80 backdrop-blur-md px-2.5 py-1 border border-white/5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span>{t.tech.interactive}</span>
            </div>

            {/* 3D Canvas */}
            <BimDiagram3D />

            {/* BIM Layer Legend */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 p-3 bg-obsidian/90 backdrop-blur-md border border-white/10 font-mono text-[10px]">
              <div className="flex items-center gap-1.5 text-offwhite">
                <span className="w-2 h-2 bg-neutral-400" />
                <span>{t.tech.layers.layer1}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gold">
                <span className="w-2 h-2 bg-gold" />
                <span>{t.tech.layers.layer2}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sky-400">
                <span className="w-2 h-2 bg-sky-400" />
                <span>{t.tech.layers.layer3}</span>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Tech Highlights Cards */}
          <div className="lg:col-span-5 space-y-4">
            {highlights && highlights.length > 0 ? (
              highlights.map((item) => (
                <div
                  key={item.id}
                  className="p-6 bg-charcoal/80 border border-white/10 space-y-2 hover:border-gold/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-gold uppercase tracking-widest">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs text-emerald-400 font-semibold">
                      {item.metrics}
                    </span>
                  </div>
                  <h4 className="font-sans text-lg font-bold uppercase text-offwhite">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs text-concrete leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))
            ) : (
              <div className="space-y-4 font-sans text-xs text-concrete">
                <div className="p-6 bg-charcoal/80 border border-white/10 space-y-2">
                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                    4D BIM & DIGITAL TWIN
                  </span>
                  <h4 className="text-base font-bold uppercase text-offwhite">
                    {language === 'bg' ? 'ПРЕЦИЗНО 3D СКАНИРАНЕ' : 'REALTIME SITE LASER TELEMETRY'}
                  </h4>
                  <p className="leading-relaxed">
                    {language === 'bg'
                      ? 'Дигиталният модел се обновява ежедневно чрез 3D сканиране с точност до 1 мм.'
                      : 'Every structural frame is validated against the digital twin before concrete pouring.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
