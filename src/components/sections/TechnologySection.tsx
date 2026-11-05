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
      tag: language === 'bg' ? 'ПОДЗЕМНА ВиК ИНФРАСТРУКТУРА' : 'UNDERGROUND W&S NETWORKS',
      metric: '100% ХЕРМЕТИЧНОСТ',
      metricLabel: language === 'bg' ? 'Хидравлична проба' : 'Pressure Tested',
      title: language === 'bg' ? 'ОБЩИНСКИ И ЧАСТНИ ВОДОПРОВОДНИ МРЕЖИ' : 'MUNICIPAL & PRIVATE WATER MAINS',
      description:
        language === 'bg'
          ? 'Професионално полагане на ПЕВП (HDPE) и чугунени водопроводи, челно и електромуфено заваряване, изграждане на канализация, шахти и сградни ВиК отклонения.'
          : 'Precision installation of HDPE and ductile iron water mains, electrofusion welding, sewage collectors, manholes, and private service connections.',
      features: [
        language === 'bg' ? 'Сертифицирано челно и електромуфено заваряване' : 'Certified Butt & Electrofusion Welding',
        language === 'bg' ? 'Монтаж на спирателни кранове и хидранти' : 'Valves, Chambers & Fire Hydrant Systems',
        language === 'bg' ? 'Пълни хидравлични изпитвания на налягане' : 'Full Hydrostatic Pressure Verification',
      ],
      accentColor: 'from-cyan-500/20 to-transparent',
      borderColor: 'group-hover:border-cyan-500/40',
    },
    {
      id: '2',
      icon: <Flame className="w-5 h-5 text-amber-400" />,
      tag: language === 'bg' ? 'АСФАЛТИРАНЕ & НАСТИЛКИ' : 'ASPHALT PAVING & SURFACING',
      metric: '160°C СМЕС',
      metricLabel: language === 'bg' ? 'Горещ асфалтобетон' : 'Hot-Mix Asphalt',
      title: language === 'bg' ? 'МАШИННО АСФАЛТИРАНЕ И ВЪЗСТАНОВЯВАНЕ' : 'MACHINE PAVING & TRENCH RESTORATION',
      description:
        language === 'bg'
          ? 'Полагане на плътен асфалтобетон и битумизиран биндер за общински улици, пътища, паркинги и частни обекти, както и цялостно асфалтиране след ВиК ремонти.'
          : 'High-density binder and wearing course paving for streets, roads, parking lots, and full roadway restoration following underground W&S installations.',
      features: [
        language === 'bg' ? 'Асфалтиране на улици, пътища и паркинги' : 'Streets, Roads & Commercial Parking Lots',
        language === 'bg' ? 'Възстановяване на настилки след ВиК траншеи' : 'Seamless Post-Trenching Asphalt Restoration',
        language === 'bg' ? 'Топла битумна заливка на работни фуги' : 'Hot Bitumen Joint Sealing & Compaction',
      ],
      accentColor: 'from-amber-500/20 to-transparent',
      borderColor: 'group-hover:border-amber-500/40',
    },
    {
      id: '3',
      icon: <Gauge className="w-5 h-5 text-emerald-400" />,
      tag: language === 'bg' ? 'ЗЕМНО ЛЕГЛО & УПЛЪТНЯВАНЕ' : 'COMPACTION & GRADE CONTROL',
      metric: '99.8% PROCTOR',
      metricLabel: language === 'bg' ? 'Плътност на основата' : 'Proctor Compaction',
      title: language === 'bg' ? 'ПОСЛОЙНО ТРАМБОВАНЕ И 3D НИВЕЛАЦИЯ' : 'LAYERED COMPACTION & 3D GRADING',
      description:
        language === 'bg'
          ? 'Прецизно уплътняване на обратните насипи над водопроводните и канализационни тръби и трошенокаменната основа 0-63 мм за нулев риск от пропадане на асфалта.'
          : 'Multi-stage compaction of pipe trench backfill and 0-63mm crushed stone base layers ensuring zero future settlement under heavy traffic.',
      features: [
        language === 'bg' ? 'Пясъчна подложка и защита на тръбопроводите' : 'Sand Bedding & Pipe Crown Protection',
        language === 'bg' ? 'Трошенокаменна основа с виброуплътняване' : '0-63mm Crushed Stone Vibratory Compaction',
        language === 'bg' ? 'Съответствие с БДС EN 13108 и ВиК нормите' : 'Full Compliance with EN 13108 & W&S Codes',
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
