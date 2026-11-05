'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { StatCounter } from '../ui/StatCounter';
import {
  Layers,
  Cpu,
  ShieldCheck,
  HardHat,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StatItem } from '@/lib/types/content';

interface BentoStatsSectionProps {
  stats?: StatItem[];
}

export function BentoStatsSection({ stats }: BentoStatsSectionProps = {}) {
  const { t, language } = useLanguage();

  const stat1Value = stats?.[0]?.value ? parseInt(stats[0].value, 10) || 15 : 15;
  const stat1Suffix = stats?.[0]?.suffix ?? '+';

  const stat2Value = stats?.[1]?.value ? parseInt(stats[1].value, 10) || 120 : 120;
  const stat2Suffix = stats?.[1]?.suffix ?? '+';

  const stat3Value = stats?.[3]?.value ? parseInt(stats[3].value, 10) || 98 : 98;
  const stat3Suffix = stats?.[3]?.suffix ?? '%';

  const stat4Value = stats?.[2]?.value ? parseInt(stats[2].value, 10) || 48 : 48;
  const stat4Suffix = stats?.[2]?.suffix ?? '';

  return (
    <section className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="font-mono text-xs text-gold uppercase tracking-widest block">
            {t.stats.badge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-offwhite">
            {t.stats.heading}
          </h2>
          <p className="font-sans text-base sm:text-lg text-concrete font-light leading-relaxed">
            {t.stats.subtitle}
          </p>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: 15+ Years (Large Stat Box) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 p-8 rounded-2xl bg-charcoal/60 border border-white/10 flex flex-col justify-between group hover:border-gold/40 transition-all duration-300"
          >
            <div className="flex items-center justify-between text-concrete">
              <span className="font-mono text-xs uppercase">{t.stats.card1Badge}</span>
              <Layers className="w-4 h-4 text-gold" />
            </div>
            <div className="my-8">
              <div className="font-mono text-5xl sm:text-6xl font-black text-offwhite tracking-tight">
                <StatCounter value={stat1Value} suffix={stat1Suffix} />
              </div>
              <span className="font-sans text-sm font-bold text-gold uppercase mt-2 block">
                {language === 'bg' ? 'ГОДИНИ ОПИТ ВЪВ ВиК И АСФАЛТИРАНЕТО' : 'YEARS IN W&S & ASPHALT INFRASTRUCTURE'}
              </span>
            </div>
            <p className="font-sans text-xs text-concrete leading-relaxed">
              {t.stats.card1Desc}
            </p>
          </motion.div>

          {/* Card 2: 120+ Completed Projects (Large Stat Box) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 p-8 rounded-2xl bg-charcoal/60 border border-white/10 flex flex-col justify-between group hover:border-gold/40 transition-all duration-300"
          >
            <div className="flex items-center justify-between text-concrete">
              <span className="font-mono text-xs uppercase">{t.stats.card2Badge}</span>
              <Cpu className="w-4 h-4 text-gold" />
            </div>
            <div className="my-8">
              <div className="font-mono text-5xl sm:text-6xl font-black text-offwhite tracking-tight">
                <StatCounter value={stat2Value} suffix={stat2Suffix} />
              </div>
              <span className="font-sans text-sm font-bold text-gold uppercase mt-2 block">
                {language === 'bg' ? 'ИЗГРАДЕНИ ВиК И АСФАЛТОВИ ОБЕКТА' : 'COMPLETED W&S & ASPHALT PROJECTS'}
              </span>
            </div>
            <p className="font-sans text-xs text-concrete leading-relaxed">
              {t.stats.card2Desc}
            </p>
          </motion.div>

          {/* Card 3: 98% On-Time Completion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 p-8 rounded-2xl bg-charcoal/60 border border-white/10 flex flex-col justify-between group hover:border-gold/40 transition-all duration-300"
          >
            <div className="flex items-center justify-between text-concrete">
              <span className="font-mono text-xs uppercase">{t.stats.card3Badge}</span>
              <ShieldCheck className="w-4 h-4 text-gold" />
            </div>
            <div className="my-8">
              <div className="font-mono text-5xl sm:text-6xl font-black text-offwhite tracking-tight">
                <StatCounter value={stat3Value} suffix={stat3Suffix} />
              </div>
              <span className="font-sans text-sm font-bold text-gold uppercase mt-2 block">
                {language === 'bg' ? 'ТОЧНОСТ В СРОКОВЕТЕ И ГРАФИКА' : 'ON-TIME ROAD OPENING'}
              </span>
            </div>
            <p className="font-sans text-xs text-concrete leading-relaxed">
              {t.stats.card3Desc}
            </p>
          </motion.div>

          {/* Card 4: Full-width Field Craftmanship */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-12 p-8 sm:p-12 rounded-2xl bg-charcoal/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-8 group hover:border-gold/40 transition-all duration-300"
          >
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase">
                <HardHat className="w-4 h-4" />
                <span>{t.stats.card4Badge}</span>
              </div>
              <h3 className="font-sans text-2xl sm:text-3xl font-black uppercase text-offwhite">
                {t.stats.card4Title}
              </h3>
              <p className="font-sans text-sm text-concrete leading-relaxed">
                {t.stats.card4Desc}
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end flex-shrink-0">
              <div className="font-mono text-4xl sm:text-5xl font-black text-gold">
                <StatCounter value={stat4Value} suffix={stat4Suffix} />
              </div>
              <span className="font-mono text-xs text-concrete uppercase mt-1">
                {language === 'bg' ? 'ИНЖЕНЕРИ И ОПЕРАТОРИ НА ТЕЖКА ТЕХНИКА' : 'FIELD ENGINEERS & FLEET OPERATORS'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
