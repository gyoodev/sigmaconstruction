'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TechHighlight } from '@/lib/types/content';
import { ShieldCheck, Radio, Flame, Gauge, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TechnologySectionProps {
  highlights?: TechHighlight[];
}

export function TechnologySection({ highlights }: TechnologySectionProps) {
  const { t, language } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const defaultTechPillars = [
    {
      id: '1',
      icon: <Radio className="w-5 h-5 text-cyan-400" />,
      tag: language === 'bg' ? '3D GPS & ТЕЛЕМАТИКА' : '3D GPS MACHINE CONTROL',
      metric: '± 2.0 MM',
      metricLabel: language === 'bg' ? 'Лазерен толеранс' : 'Grade Tolerance',
      title: language === 'bg' ? 'АВТОМАТИЗИРАНО ГРЕЙДИРАНЕ & НИВЕЛАЦИЯ' : 'AUTOMATED 3D GRADE CONTROL',
      description:
        language === 'bg'
          ? 'Автоматично лазерно управление на греблото на грейдера с Trimble 3D GPS за идеални надлъжни и напречни наклони на земното легло и трошенокаменната основа.'
          : 'Trimble 3D satellite and total-station blade control ensuring sub-centimeter roadway slopes, perfect cross-fall, and rapid drainage.',
      features: [
        language === 'bg' ? 'Trimble Earthworks 3D GPS' : 'Trimble Earthworks 3D GPS',
        language === 'bg' ? 'Дигитални CAD теренни модели' : 'Direct Digital CAD Surface Sync',
        language === 'bg' ? 'Нулева загуба на инертни материали' : 'Zero Material Over-Excavation',
      ],
      accentColor: 'from-cyan-500/20 to-transparent',
      borderColor: 'group-hover:border-cyan-500/40',
    },
    {
      id: '2',
      icon: <Flame className="w-5 h-5 text-amber-400" />,
      tag: language === 'bg' ? 'ТЕРМИЧНО СКАНИРАНЕ' : 'THERMAL PROFILING',
      metric: '160°C CONST',
      metricLabel: language === 'bg' ? 'Температура на сместа' : 'Mat Temperature',
      title: language === 'bg' ? 'НЕПРЕКЪСНАТ ТЕМПЕРАТУРЕН МОНИТОРИНГ' : 'NON-STOP THERMAL HOMOGENEITY',
      description:
        language === 'bg'
          ? 'Инфрачервени термовизионни скенери следят температурата на асфалтовата смес зад дъската на асфалтополагача в реално време, елиминирайки студени зони.'
          : 'Continuous infrared sensor arrays map surface temperatures behind the paver screed in real time, preventing thermal segregation.',
      features: [
        language === 'bg' ? 'IR термични линейни скенери' : 'Real-time IR Thermal Line Scanners',
        language === 'bg' ? 'Предотвратява температурна сегрегация' : 'Eliminates Cold Pavement Joints',
        language === 'bg' ? 'Оптимален температурен прозорец за валиране' : 'Optimized Roller Compaction Window',
      ],
      accentColor: 'from-amber-500/20 to-transparent',
      borderColor: 'group-hover:border-amber-500/40',
    },
    {
      id: '3',
      icon: <Gauge className="w-5 h-5 text-emerald-400" />,
      tag: language === 'bg' ? 'ПЛЪТНОСТ & УСТОЙЧИВОСТ' : 'COMPACTION & QA/QC',
      metric: '99.8% PROCTOR',
      metricLabel: language === 'bg' ? 'Плътност по Проктор' : 'Proctor Compaction',
      title: language === 'bg' ? 'ЛАБОРАТОРЕН И ДИНАМИЧЕН КОНТРОЛ' : 'NUCLEAR & DYNAMIC DENSITY VERIFICATION',
      description:
        language === 'bg'
          ? 'Послоен динамичен контрол на модула на деформация Ev2 и ядрена плътност за максимална устойчивост на натоварване от тежкотоварен трафик.'
          : 'In-situ nuclear density verification and Ev2 dynamic plate load testing guaranteeing maximum load-bearing resistance against heavy wheel rutting.',
      features: [
        language === 'bg' ? 'Изотопен влагомер и плътност Troxler' : 'Troxler Nuclear Density Gauging',
        language === 'bg' ? 'Штампова проба с динамична плоча Ev2' : 'Dynamic Plate Load Testing Ev2',
        language === 'bg' ? 'Съответствие с БДС EN 13108 & Еврокод' : 'Full EN 13108 European Compliance',
      ],
      accentColor: 'from-emerald-500/20 to-transparent',
      borderColor: 'group-hover:border-emerald-500/40',
    },
  ];

  return (
    <section className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              {t.tech.badge}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.tech.heading}
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-950/40 px-3.5 py-2 border border-emerald-800/40 rounded-lg">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.tech.bimCert}</span>
          </div>
        </div>

        {/* 3 Clean Modern Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {defaultTechPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative p-8 rounded-2xl bg-charcoal/60 border border-white/10 ${pillar.borderColor} transition-all duration-300 flex flex-col justify-between group overflow-hidden`}
            >
              {/* Subtle dynamic glow corner */}
              <div
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${pillar.accentColor} pointer-events-none transition-opacity duration-300 ${
                  hoveredCard === idx ? 'opacity-100' : 'opacity-40'
                }`}
              />

              <div className="relative z-10 space-y-6">
                {/* Card Top: Icon & Metric Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-obsidian border border-white/10 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-sm font-bold text-offwhite block">
                      {pillar.metric}
                    </span>
                    <span className="text-[10px] text-concrete uppercase tracking-wider block">
                      {pillar.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Subtitle Tag & Main Title */}
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                    {pillar.tag}
                  </span>
                  <h3 className="font-sans text-xl font-bold uppercase text-offwhite tracking-tight group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-concrete font-light leading-relaxed">
                  {pillar.description}
                </p>

                {/* Bullet Points */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  {pillar.features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-center gap-2 text-xs font-mono text-concrete"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
