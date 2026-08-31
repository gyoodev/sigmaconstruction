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
      tag: language === 'bg' ? '4D BIM & ДИГИТАЛЕН БЛИЗНАК' : '4D BIM & DIGITAL TWIN',
      metrics: 'LOD 400',
      title: language === 'bg' ? 'ПРЕДВАРИТЕЛНА ВИРТУАЛНА СГЛОБКА' : 'PRE-CONSTRUCTION VIRTUAL ASSEMBLY',
      description:
        language === 'bg'
          ? 'Елиминиране на пространствени колизии между носещата конструкция и ОВК трасетата преди полагането на първия кубик бетон.'
          : 'Total spatial collision elimination between load-bearing structural frames and MEP networks before ground excavation.',
    },
    {
      id: '2',
      tag: language === 'bg' ? 'ЛАЗЕРНА ТЕЛЕМЕТРИЯ' : 'LASER TELEMETRY',
      metrics: '± 1.0 MM',
      title: language === 'bg' ? 'СУБМИЛИМЕТРОВ ГЕОДЕЗИЧЕН КОНТРОЛ' : 'SUB-MILLIMETER GEODETIC CONTROL',
      description:
        language === 'bg'
          ? 'Роботизирано 3D облачно лазерно сканиране на кофражите и армировката за гарантирано съответствие с архитектурния модел.'
          : 'Robotic 3D point-cloud laser verification of formwork and rebar cages ensuring 100% compliance with engineered tolerances.',
    },
    {
      id: '3',
      tag: language === 'bg' ? 'СЕИЗМИЧНОСТ И ЕВРОКОД' : 'SEISMIC EUROCODE 8',
      metrics: 'CLASS IX',
      title: language === 'bg' ? 'НЕЛИНЕЕН КОНСТРУКТИВЕН АНАЛИЗ' : 'NONLINEAR FINITE ELEMENT CALCULUS',
      description:
        language === 'bg'
          ? 'Динамични сеизмични симулации и предварително напрегнати плочи за максимални светли отвори и дълговечност над 100 години.'
          : 'Dynamic time-history seismic simulations and post-tensioned slabs delivering column-free spans engineered for century-long lifespans.',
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
