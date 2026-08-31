'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Compass, Layers, Activity, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroHUDProps {
  coordinates?: string;
  structuralSystem?: string;
  completionYear?: string;
  bimPhase?: string;
  activePhaseText?: string;
  activePhaseIndex?: number;
  onSelectPhase?: (index: number) => void;
}

export function HeroHUD({
  coordinates,
  structuralSystem,
  completionYear,
  bimPhase,
  activePhaseText,
  activePhaseIndex = 1,
  onSelectPhase,
}: HeroHUDProps) {
  const { t } = useLanguage();

  const coords = coordinates || t.hero.hud.coordinates;
  const structSys = structuralSystem || t.hero.hud.structuralSystem;
  const compYear = completionYear || t.hero.hud.completionYear;
  const bim = bimPhase || t.hero.hud.bimPhase;
  const activeStage = activePhaseText || t.hero.hud.phases.phase1;

  const phases = [
    { index: 1, label: t.hero.hud.phases.phase1, short: '01 BLUEPRINT' },
    { index: 2, label: t.hero.hud.phases.phase2, short: '02 STRUCTURE' },
    { index: 3, label: t.hero.hud.phases.phase3, short: '03 ENVELOPE' },
    { index: 4, label: t.hero.hud.phases.phase4, short: '04 COMPLETE' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-10 font-mono text-[11px] uppercase tracking-widest text-concrete">
      {/* Top HUD Line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Top Left: Coordinates & System */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center gap-3 bg-obsidian/70 backdrop-blur-md px-3 py-1.5 border border-white/5"
        >
          <Compass className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span className="text-offwhite font-medium">{coords}</span>
          <span className="text-white/20">|</span>
          <span className="text-concrete">{structSys}</span>
        </motion.div>

        {/* Top Right: Realtime Structural Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden sm:flex items-center gap-3 bg-obsidian/70 backdrop-blur-md px-3 py-1.5 border border-white/5"
        >
          <Activity className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span>{t.hero.hud.loadAnalysis}</span>
          <span className="text-emerald-400 font-semibold">{t.hero.hud.nominal}</span>
        </motion.div>
      </div>

      {/* Center Right: 3D Transformation Phase Controller Card */}
      <div className="flex justify-end pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hidden lg:flex flex-col gap-3 bg-obsidian/85 backdrop-blur-md p-4 border border-white/10 max-w-xs shadow-2xl shadow-black/60"
        >
          <div className="flex items-center justify-between text-[10px] text-gold border-b border-white/10 pb-2">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-gold" />
              {t.hero.hud.matrixTitle}
            </span>
            <span className="text-gold/80 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> 3D BIM
            </span>
          </div>

          {/* Interactive Phase Buttons */}
          <div className="flex flex-col gap-1.5">
            {phases.map((p) => {
              const isActive = activePhaseIndex === p.index;
              return (
                <button
                  key={`phase-btn-${p.index}`}
                  onClick={() => onSelectPhase?.(p.index)}
                  className={`text-left text-[10px] px-2.5 py-1.5 border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-gold/15 border-gold text-gold font-bold shadow-sm shadow-gold/20'
                      : 'bg-charcoal/40 border-white/5 text-concrete hover:border-white/20 hover:text-offwhite'
                  }`}
                >
                  <span className="truncate">{p.label}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ml-2 flex-shrink-0 ${
                    isActive ? 'bg-gold ring-2 ring-gold/40' : 'bg-white/10 group-hover:bg-white/30'
                  }`} />
                </button>
              );
            })}
          </div>

          <div className="space-y-1 text-[9px] pt-1 border-t border-white/5">
            <div className="flex justify-between">
              <span className="text-concrete">{t.hero.hud.deflection}</span>
              <span className="text-offwhite">± 1.2 MM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-concrete">{t.hero.hud.coreAnchors}</span>
              <span className="text-gold font-medium">{t.hero.hud.postTensioned}</span>
            </div>
          </div>

          {/* Scroll instruction hint */}
          <div className="text-[9px] text-concrete/70 border-t border-white/5 pt-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span>{t.hero.hud.scrollHint}</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom HUD Line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Bottom Left: BIM Phase info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-2 bg-obsidian/70 backdrop-blur-md px-3 py-1.5 border border-white/5"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-offwhite">{bim}</span>
          <span className="text-white/20">/</span>
          <span className="text-gold">{compYear}</span>
        </motion.div>

        {/* Bottom Right: Standards Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden md:flex items-center gap-2 bg-obsidian/70 backdrop-blur-md px-3 py-1.5 border border-white/5"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-gold" />
          <span>{t.hero.hud.eurocode}</span>
        </motion.div>
      </div>
    </div>
  );
}
