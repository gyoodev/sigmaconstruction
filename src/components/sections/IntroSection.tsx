'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IntroContent } from '@/lib/types/content';
import { useLanguage } from '@/context/LanguageContext';
import { Truck, Compass, ShieldCheck } from 'lucide-react';

interface IntroSectionProps {
  content?: IntroContent;
}

export function IntroSection({ content }: IntroSectionProps) {
  const { t, language } = useLanguage();

  const headline = language === 'bg'
    ? 'От подземния водопровод до финалния асфалт — две ключови направления, един надежден изпълнител.'
    : 'From underground water mains to final asphalt — two core disciplines, one trusted contractor.';

  const bodyText = t.intro.body;

  const pillars = [
    {
      icon: <Compass className="w-5 h-5 text-gold" />,
      title: language === 'bg' ? 'Водопроводни и ВиК мрежи' : 'Municipal & Private Water Mains',
      desc: language === 'bg'
        ? 'Изграждане и рехабилитация на общински и частни водопроводни мрежи, канализация, сградни отклонения и хидранти.'
        : 'Construction and rehabilitation of municipal and private water supply networks, sewage lines, and service connections.',
    },
    {
      icon: <Truck className="w-5 h-5 text-gold" />,
      title: language === 'bg' ? 'Професионално асфалтиране' : 'Precision Asphalt Paving',
      desc: language === 'bg'
        ? 'Машинно и ръчно асфалтиране на улици, пътища, паркинги, частни дворове и пълно възстановяване на настилки след ВиК изкопи.'
        : 'Machine and manual asphalt paving of streets, roads, parking lots, private yards, and full trench restoration.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold" />,
      title: language === 'bg' ? 'Собствена механизация и контрол' : 'In-House Fleet & Quality Control',
      desc: language === 'bg'
        ? 'Собствени багери, асфалтополагачи и валяци за бързо изпълнение, изпитване на водопроводите и дълготрайна настилка.'
        : 'Company-owned excavators, pavers, and rollers ensuring rapid delivery, pressure testing, and durable pavement.',
    },
  ];

  return (
    <section className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Editorial Narrative Block */}
        <div className="max-w-4xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-white/10 rounded-full font-mono text-xs text-gold uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>{t.intro.eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-offwhite leading-[1.08]"
          >
            {headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-concrete font-light leading-relaxed max-w-3xl"
          >
            {bodyText}
          </motion.p>
        </div>

        {/* 3 Clean Strategic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 mt-16 border-t border-white/10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              className="p-6 sm:p-8 rounded-2xl bg-charcoal/50 border border-white/10 hover:border-gold/30 transition-all duration-300 space-y-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="font-sans text-lg font-bold text-offwhite uppercase tracking-tight group-hover:text-gold transition-colors">
                {pillar.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-concrete leading-relaxed font-light">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
