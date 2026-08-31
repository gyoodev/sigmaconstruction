'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, DraftingCompass } from 'lucide-react';
import { BlueprintBuildingScene } from '../3d/BlueprintBuildingScene';
import { HeroHUD } from '../3d/HeroHUD';
import { MagneticButton } from '../ui/MagneticButton';
import { HeroContent } from '@/lib/types/content';
import { useLanguage } from '@/context/LanguageContext';

interface HeroSectionProps {
  content?: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const { t, language } = useLanguage();
  const [activePhaseIndex, setActivePhaseIndex] = useState(1);
  const [activeStageText, setActiveStageText] = useState(t.hero.hud.phases.phase1);
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number | undefined>(undefined);

  const eyebrow = language === 'bg' ? t.hero.eyebrow : (content?.eyebrow || t.hero.eyebrow);
  const title1 = language === 'bg' ? t.hero.titleLine1 : (content?.titleLine1 || t.hero.titleLine1);
  const title2 = language === 'bg' ? t.hero.titleLine2 : (content?.titleLine2 || t.hero.titleLine2);
  const subtitle = language === 'bg' ? t.hero.subtitle : (content?.subtitle || t.hero.subtitle);
  const primaryCta = language === 'bg' ? t.hero.exploreProjects : (content?.primaryCtaText || t.hero.exploreProjects);
  const secondaryCta = language === 'bg' ? t.hero.startProject : (content?.secondaryCtaText || t.hero.startProject);

  const handlePhaseChange = (phaseIndex: number) => {
    setActivePhaseIndex(phaseIndex);
    switch (phaseIndex) {
      case 1:
        setActiveStageText(t.hero.hud.phases.phase1);
        break;
      case 2:
        setActiveStageText(t.hero.hud.phases.phase2);
        break;
      case 3:
        setActiveStageText(t.hero.hud.phases.phase3);
        break;
      case 4:
        setActiveStageText(t.hero.hud.phases.phase4);
        break;
      default:
        setActiveStageText(t.hero.hud.phases.phase1);
    }
  };

  const handleSelectPhase = (phaseIdx: number) => {
    setSelectedPhaseIndex(phaseIdx);
    handlePhaseChange(phaseIdx);
  };

  return (
    <section className="relative w-full min-h-screen bg-obsidian text-offwhite flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-grid-architectural opacity-25 pointer-events-none" />

      {/* 3D Scene Layer (Full Canvas Background / Right Hemisphere) */}
      <div className="absolute inset-0 z-0">
        <BlueprintBuildingScene
          selectedPhaseIndex={selectedPhaseIndex}
          onPhaseChange={(idx) => handlePhaseChange(idx)}
          className="w-full h-full"
        />
      </div>

      {/* Futuristic HUD Overlay */}
      <HeroHUD
        coordinates={content?.hudCoordinates}
        structuralSystem={content?.hudStructuralSystem}
        completionYear={content?.hudCompletionYear}
        bimPhase={content?.hudBimPhase}
        activePhaseText={activeStageText}
        activePhaseIndex={activePhaseIndex}
        onSelectPhase={handleSelectPhase}
      />

      {/* Foreground Hero Content (Left Alignment) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full relative z-20 pointer-events-none">
        <div className="max-w-2xl">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal/80 border border-white/10 backdrop-blur-md mb-6"
          >
            <DraftingCompass className="w-3.5 h-3.5 text-gold" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gold">
              {eyebrow}
            </span>
          </motion.div>

          {/* Main Massive Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.92] text-offwhite"
          >
            <span className="block">{title1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-offwhite to-gold">
              {title2}
            </span>
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 font-sans text-base sm:text-lg text-concrete max-w-lg leading-relaxed font-light"
          >
            {subtitle}
          </motion.p>

          {/* Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4 pointer-events-auto"
          >
            <Link href={content?.primaryCtaLink || '/projects'}>
              <MagneticButton className="px-8 py-4 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 group shadow-lg shadow-gold/10">
                <span className="flex items-center gap-2">
                  {primaryCta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </MagneticButton>
            </Link>

            <Link href={content?.secondaryCtaLink || '/contact'}>
              <MagneticButton className="px-8 py-4 bg-charcoal/80 hover:bg-white/10 text-offwhite font-mono text-xs uppercase tracking-widest border border-white/10 backdrop-blur-md transition-all duration-300">
                <span>{secondaryCta}</span>
              </MagneticButton>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none font-mono text-[10px] uppercase tracking-widest text-concrete"
      >
        <span>{t.hero.scrollPrompt}</span>
        <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
      </motion.div>
    </section>
  );
}
