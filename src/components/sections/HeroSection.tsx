'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  PhoneCall,
  ShieldCheck,
  Award,
  Layers,
  Sparkles,
  Truck,
} from 'lucide-react';
import { RoadConstructionHeroVisual } from '../hero/RoadConstructionHeroVisual';
import { MagneticButton } from '../ui/MagneticButton';
import { HeroContent } from '@/lib/types/content';
import { useLanguage } from '@/context/LanguageContext';

interface HeroSectionProps {
  content?: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const { t, language } = useLanguage();
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(3);

  const eyebrow = t.hero.eyebrow;
  const title1 = t.hero.titleLine1;
  const title2 = t.hero.titleLine2;
  const subtitle = t.hero.subtitle;
  const primaryCta = t.hero.startProject;
  const secondaryCta = t.hero.exploreProjects;

  const trustMetrics = [
    {
      icon: <Award className="w-3.5 h-3.5 text-gold" />,
      label: language === 'bg' ? '15+ ГОДИНИ ОПИТ' : '15+ YRS MASTERY',
      value: '2011 — 2026',
    },
    {
      icon: <Truck className="w-3.5 h-3.5 text-gold" />,
      label: language === 'bg' ? 'ТЕЖКА МЕХАНИЗАЦИЯ' : 'HEAVY FLEET',
      value: '50+ ЕДИНИЦИ',
    },
    {
      icon: <Layers className="w-3.5 h-3.5 text-gold" />,
      label: language === 'bg' ? 'АСФАЛТИРАНА ПЛОЩ' : 'PAVED AREA',
      value: '1 500 000+ M²',
    },
    {
      icon: <ShieldCheck className="w-3.5 h-3.5 text-gold" />,
      label: language === 'bg' ? 'ПЛЪТНОСТ ПРОКТОР' : 'COMPACTION SPEC',
      value: '99.8% PROCTOR',
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-obsidian text-offwhite flex items-center justify-center overflow-hidden pt-28 pb-16 lg:py-32">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-grid-architectural opacity-15 pointer-events-none" />

      {/* Atmospheric Ambient Road Glow Flares */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-radial from-gold/15 via-gold/5 to-transparent pointer-events-none blur-3xl" />
      <div className="absolute top-1/2 -right-32 w-[500px] h-[500px] bg-gradient-radial from-amber-600/10 via-gold/5 to-transparent pointer-events-none blur-3xl" />

      {/* Main Responsive Grid Layout Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">
          {/* Left Column: Monumental Narrative & Conversion Hub */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-8">
            {/* Active Readiness Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-charcoal/90 border border-gold/30 rounded-full font-mono text-xs text-gold uppercase tracking-wider shadow-lg shadow-gold/5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-semibold">
                {language === 'bg'
                  ? 'ПЪТНО СТРОИТЕЛСТВО • ИЗКОПИ • АСФАЛТИРАНЕ'
                  : 'ROAD CONSTRUCTION • EARTHMOVING • PAVING'}
              </span>
            </motion.div>

            {/* Monumental Typography with Gold Gradient Highlights */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-4xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight leading-[0.96] text-offwhite"
              >
                {title1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-amber-300 to-gold drop-shadow-sm font-black">
                  {title2}
                </span>
              </motion.h1>
            </div>

            {/* Subtitle Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-base sm:text-lg text-concrete font-light max-w-xl leading-relaxed"
            >
              {subtitle}
            </motion.p>

            {/* Interactive CTAs & Quick Hotline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link href="/contact">
                <MagneticButton className="px-7 py-3.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-gold/20 flex items-center gap-2.5 group rounded-lg">
                  <span>{primaryCta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>
              </Link>

              <Link href="/projects">
                <MagneticButton className="px-6 py-3.5 bg-charcoal/80 hover:bg-white/10 text-offwhite font-mono text-xs uppercase tracking-widest border border-white/15 backdrop-blur-md transition-all duration-300 rounded-lg">
                  <span>{secondaryCta}</span>
                </MagneticButton>
              </Link>

              {/* Direct Quick Hotline Link */}
              <a
                href="tel:+359888123456"
                className="inline-flex items-center gap-2 px-4 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-mono text-xs text-concrete hover:text-gold transition-colors group"
                title={language === 'bg' ? 'Директна връзка с дежурен диспечер' : 'Direct Dispatch Hotline'}
              >
                <PhoneCall className="w-3.5 h-3.5 text-gold transition-transform group-hover:scale-110" />
                <span>+359 88 812 3456</span>
              </a>
            </motion.div>

            {/* Trust Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono max-w-xl"
            >
              {trustMetrics.map((item, idx) => (
                <div key={`metric-${idx}`} className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    {item.icon}
                    <span className="text-[10px] text-concrete tracking-wider block uppercase truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-offwhite block">
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Modern Smooth Animated Road Construction Visual Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 w-full"
          >
            <RoadConstructionHeroVisual
              onPhaseSelect={(index) => setActivePhaseIndex(index)}
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Floating Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-20 font-mono text-[10px] text-concrete uppercase tracking-widest hidden sm:flex"
      >
        <span>{t.hero.scrollPrompt}</span>
        <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
      </motion.div>
    </section>
  );
}
