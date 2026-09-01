'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Compass, ShieldCheck, Sparkles, Building, Layers, CheckCircle2 } from 'lucide-react';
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
  const [explosionFactor, setExplosionFactor] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  const eyebrow = t.hero.eyebrow;
  const title1 = t.hero.titleLine1;
  const title2 = t.hero.titleLine2;
  const subtitle = t.hero.subtitle;
  const primaryCta = t.hero.exploreProjects;
  const secondaryCta = t.hero.startProject;

  const getPhaseText = (phaseIndex: number) => {
    switch (phaseIndex) {
      case 1:
        return t.hero.hud.phases.phase1;
      case 2:
        return t.hero.hud.phases.phase2;
      case 3:
        return t.hero.hud.phases.phase3;
      case 4:
        return t.hero.hud.phases.phase4;
      default:
        return t.hero.hud.phases.phase1;
    }
  };

  useEffect(() => {
    setActiveStageText(getPhaseText(activePhaseIndex));
  }, [language, activePhaseIndex]);

  const handlePhaseChange = (phaseIndex: number) => {
    setActivePhaseIndex(phaseIndex);
    setActiveStageText(getPhaseText(phaseIndex));
  };

  const handleSelectPhase = (phaseIdx: number) => {
    setSelectedPhaseIndex(phaseIdx);
    handlePhaseChange(phaseIdx);
  };

  const trustMetrics = [
    { label: language === 'bg' ? '15+ ГОДИНИ ОПИТ' : '15+ YRS MASTERY', value: '2011 — 2026' },
    { label: language === 'bg' ? 'ДИГИТАЛЕН БЛИЗНАК' : 'DIGITAL TWIN', value: 'LOD 400 BIM' },
    { label: language === 'bg' ? 'СТРОИТЕЛЕН ТОЛЕРАНС' : 'FIELD TOLERANCE', value: '±0.8 MM' },
    { label: language === 'bg' ? 'СТРУКТУРНА ГАРАНЦИЯ' : 'STRUCTURAL WARRANTY', value: '10 ГОДИНИ' },
  ];

  return (
    <section className="relative w-full min-h-screen bg-obsidian text-offwhite flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-grid-architectural opacity-25 pointer-events-none" />

      {/* 3D Scene Layer (Interactive 4D Construction Process & Sigma Monolith) */}
      <div className="absolute inset-0 z-0 opacity-95">
        <BlueprintBuildingScene
          onPhaseChange={handlePhaseChange}
          selectedPhaseIndex={selectedPhaseIndex}
          fixedExplosion={explosionFactor > 0 ? explosionFactor : undefined}
          autoRotate={autoRotate}
        />
      </div>

      {/* Cybernetic Telemetry HUD Overlay */}
      <HeroHUD
        activePhaseText={activeStageText}
        activePhaseIndex={activePhaseIndex}
        onSelectPhase={handleSelectPhase}
        explosionFactor={explosionFactor}
        onExplosionChange={setExplosionFactor}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
      />

      {/* Foreground Hero Narrative Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-20 w-full pointer-events-none">
        <div className="max-w-3xl space-y-8">
          {/* Brand Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-charcoal/85 border border-gold/40 backdrop-blur-md font-mono text-xs text-gold uppercase tracking-widest pointer-events-auto shadow-lg"
          >
            <span className="w-4 h-4 rounded-full bg-gold/20 flex items-center justify-center text-[10px] font-bold text-gold">
              Σ
            </span>
            <span className="font-semibold">{eyebrow}</span>
          </motion.div>

          {/* Monumental Architectural Typography */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.92] text-offwhite"
            >
              {title1} <br />
              <span className="text-gold italic font-light drop-shadow-sm">
                {title2}
              </span>
            </motion.h1>
          </div>

          {/* Subtitle Manifesto */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-lg sm:text-xl text-concrete font-light max-w-xl leading-relaxed"
          >
            {subtitle}
          </motion.p>

          {/* Dual Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2 pointer-events-auto"
          >
            <Link href="/projects">
              <MagneticButton className="px-8 py-4 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-gold/15 flex items-center gap-2.5 group">
                <span>{primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
            </Link>

            <Link href="/contact">
              <MagneticButton className="px-8 py-4 bg-charcoal/85 hover:bg-white/10 text-offwhite font-mono text-xs uppercase tracking-widest border border-white/15 backdrop-blur-md transition-all duration-300">
                <span>{secondaryCta}</span>
              </MagneticButton>
            </Link>
          </motion.div>

          {/* Fast Trust Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 pointer-events-auto max-w-2xl font-mono"
          >
            {trustMetrics.map((item, idx) => (
              <div key={`metric-${idx}`} className="space-y-0.5">
                <span className="text-[9px] text-concrete tracking-wider block uppercase">
                  {item.label}
                </span>
                <span className="text-xs font-bold text-offwhite block">
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20 font-mono text-[10px] text-concrete uppercase tracking-widest"
      >
        <span>{t.hero.scrollPrompt}</span>
        <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
      </motion.div>
    </section>
  );
}
