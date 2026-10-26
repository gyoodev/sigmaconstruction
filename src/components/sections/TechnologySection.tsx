'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LayeredConstruction3D } from '../3d/LayeredConstruction3D';
import { TechHighlight } from '@/lib/types/content';
import { ShieldCheck, Cpu, Layers, Box, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TechnologySectionProps {
  highlights?: TechHighlight[];
}

export function TechnologySection({ highlights }: TechnologySectionProps) {
  const { t, language } = useLanguage();

  const defaultHighlights = [
    {
      id: '1',
      tag: language === 'bg' ? '3D GPS & ТЕЛЕМАТИКА' : '3D GPS MACHINE CONTROL',
      metrics: '± 2.0 MM',
      title: language === 'bg' ? 'АВТОМАТИЗИРАНО ГРЕЙДИРАНЕ & НИВЕЛАЦИЯ' : 'AUTOMATED 3D GRADE CONTROL',
      description:
        language === 'bg'
          ? 'Автоматично лазерно управление на греблото на грейдера с Trimble 3D GPS за идеални надлъжни и напречни наклони на земното легло.'
          : 'Automated Trimble 3D blade guidance ensuring sub-centimeter roadway slopes, perfect cross-fall, and optimal water drainage.',
    },
    {
      id: '2',
      tag: language === 'bg' ? 'ТЕРМИЧНО СКАНИРАНЕ' : 'THERMAL PROFILING',
      metrics: '160°C CONST',
      title: language === 'bg' ? 'НЕПРЕКЪСНАТ ТЕМПЕРАТУРЕН МОНИТОРИНГ' : 'NON-STOP THERMAL HOMOGENEITY',
      description:
        language === 'bg'
          ? 'Инфрачервени сензори следят температурата на асфалтовата смес зад дъската на асфалтополагача за елиминиране на студени зони.'
          : 'Real-time infrared scanners inspect asphalt mat temperature directly behind the screed, eliminating thermal segregation.',
    },
    {
      id: '3',
      tag: language === 'bg' ? 'ПЛЪТНОСТ & ИЗНОСВАНЕ' : 'COMPACTION & RUT RESISTANCE',
      metrics: '99.8% PROCTOR',
      title: language === 'bg' ? 'ЛАБОРАТОРЕН И ДИНАМИЧЕН КОНТРОЛ' : 'NUCLEAR & DYNAMIC DENSITY VERIFICATION',
      description:
        language === 'bg'
          ? 'Послоен изотопен и динамичен контрол на модула на еластичност Ev2 за максимална устойчивост на натоварване от тежкотоварен трафик.'
          : 'In-situ nuclear density verification and Ev2 plate load testing ensuring total resistance to heavy axle rutting and freeze-thaw cycles.',
    },
  ];

  const items = highlights && highlights.length > 0 ? highlights : defaultHighlights;

  return (
    <section className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/10 pb-8">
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

        {/* 3D Layered Dissection & Technical Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: State-of-the-Art Layered Construction 3D Model */}
          <div className="lg:col-span-7 shadow-2xl">
            <LayeredConstruction3D />
          </div>

          {/* Right 5 Cols: Tech Highlights Cards */}
          <div className="lg:col-span-5 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-6 bg-charcoal/80 border border-white/10 space-y-3 hover:border-gold/50 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-emerald-400 font-semibold px-2 py-0.5 bg-emerald-950/50 border border-emerald-800/40">
                    {item.metrics}
                  </span>
                </div>
                <h4 className="font-sans text-lg font-bold uppercase text-offwhite group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
                <p className="font-sans text-xs text-concrete leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
