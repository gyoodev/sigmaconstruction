'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Compass, Layers, Activity, Sparkles, Sliders, Eye, RotateCw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroHUDProps {
  coordinates?: string;
  structuralSystem?: string;
  completionYear?: string;
  bimPhase?: string;
  activePhaseText?: string;
  activePhaseIndex?: number;
  onSelectPhase?: (index: number) => void;
  explosionFactor?: number;
  onExplosionChange?: (val: number) => void;
  isWireframe?: boolean;
  onToggleWireframe?: () => void;
  autoRotate?: boolean;
  onToggleAutoRotate?: () => void;
}

export function HeroHUD({
  coordinates,
  structuralSystem,
  completionYear,
  bimPhase,
  activePhaseText,
  activePhaseIndex = 1,
  onSelectPhase,
  explosionFactor = 0,
  onExplosionChange,
  isWireframe = false,
  onToggleWireframe,
  autoRotate = true,
  onToggleAutoRotate,
}: HeroHUDProps) {
  const { t, language } = useLanguage();

  const coords = coordinates || t.hero.hud.coordinates;
  const structSys = structuralSystem || t.hero.hud.structuralSystem;
  const compYear = completionYear || t.hero.hud.completionYear;
  const bim = bimPhase || t.hero.hud.bimPhase;

  const phases = [
    {
      index: 1,
      num: '01',
      title: language === 'bg' ? 'ГЕОТЕХНИКА & СОНДАЖИ' : 'GEOTECHNICAL & PILING',
      sub: 'LOD 200 • Earth Strata & Excavator',
    },
    {
      index: 2,
      num: '02',
      title: language === 'bg' ? 'СТОМАНОБЕТОНЕН КАРКАС' : 'STRUCTURAL SHEAR CORE',
      sub: 'LOD 300 • Columns, Walls & Stairs',
    },
    {
      index: 3,
      num: '03',
      title: language === 'bg' ? '4D MEP & ЕТАЖНИ ПЛОЧИ' : 'MEP NETWORKS & SLABS',
      sub: 'LOD 350 • HVAC, Conduits & Scaffolding',
    },
    {
      index: 4,
      num: '04',
      title: language === 'bg' ? 'ОКАЧЕНА ФАСАДА & КУЛОКРАН' : 'GLASS FACADE & CRANE',
      sub: 'LOD 400 • Unitized Glass & Crane Payload',
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-8 lg:p-10 font-mono text-[11px] uppercase tracking-widest text-concrete">
      {/* Top HUD Line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Top Left: Live Geodetic Coordinates & Structural Class */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-3 bg-charcoal/85 backdrop-blur-md px-3.5 py-2 border border-white/10 shadow-lg pointer-events-auto"
        >
          <Compass className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span className="text-offwhite font-bold">{coords}</span>
          <span className="text-white/20">|</span>
          <span className="text-concrete hidden sm:inline">{structSys}</span>
        </motion.div>

        {/* Top Right: Realtime Load & BIM Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden sm:flex items-center gap-3 bg-charcoal/85 backdrop-blur-md px-3.5 py-2 border border-white/10 shadow-lg pointer-events-auto"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-concrete">{t.hero.hud.loadAnalysis}</span>
          <span className="text-emerald-400 font-bold">{t.hero.hud.nominal}</span>
        </motion.div>
      </div>

      {/* Center Right: Modern 4D Construction Phase Controller & Telemetry */}
      <div className="flex justify-end pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:flex flex-col gap-3.5 bg-charcoal/90 backdrop-blur-xl p-5 border border-white/15 max-w-sm shadow-2xl shadow-black/70"
        >
          {/* Header */}
          <div className="flex items-center justify-between text-[11px] text-gold border-b border-white/10 pb-2.5">
            <span className="flex items-center gap-2 font-bold">
              <Layers className="w-3.5 h-3.5 text-gold" />
              {t.hero.hud.matrixTitle}
            </span>
            <span className="text-gold/80 flex items-center gap-1 text-[10px] px-2 py-0.5 bg-gold/10 border border-gold/30">
              <Sparkles className="w-2.5 h-2.5" /> 4D BIM
            </span>
          </div>

          {/* Interactive Phase Sequence Buttons */}
          <div className="flex flex-col gap-2">
            {phases.map((p) => {
              const isActive = activePhaseIndex === p.index;
              return (
                <button
                  key={`phase-btn-${p.index}`}
                  type="button"
                  onClick={() => onSelectPhase?.(p.index)}
                  className={`text-left p-2.5 border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-gold/15 border-gold text-gold font-bold shadow-md shadow-gold/10'
                      : 'bg-obsidian/40 border-white/10 text-concrete hover:border-white/25 hover:text-offwhite'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] ${isActive ? 'text-gold font-black' : 'text-concrete'}`}>
                        {p.num}
                      </span>
                      <span className="text-[11px] tracking-wider text-offwhite group-hover:text-gold transition-colors">
                        {p.title}
                      </span>
                    </div>
                    <span className="text-[9px] text-concrete/70 block normal-case font-sans">
                      {p.sub}
                    </span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full ml-3 flex-shrink-0 transition-all ${
                      isActive ? 'bg-gold ring-4 ring-gold/30' : 'bg-white/10 group-hover:bg-white/30'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Realtime Telemetry Readout */}
          <div className="space-y-1.5 text-[9px] pt-2 border-t border-white/10">
            <div className="flex justify-between">
              <span className="text-concrete">{t.hero.hud.deflection}</span>
              <span className="text-emerald-400 font-bold">± 0.8 MM (LOD 400)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-concrete">{t.hero.hud.coreAnchors}</span>
              <span className="text-gold font-semibold">{t.hero.hud.postTensioned}</span>
            </div>
          </div>

          {/* Interactive 3D Orbit & Stratigraphy Controls */}
          {onExplosionChange && (
            <div className="pt-2 border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-concrete flex items-center gap-1.5">
                  <Sliders className="w-3 h-3 text-gold" />
                  {language === 'bg' ? 'РАЗГЛОБЯВАНЕ:' : 'VERTICAL STRATA:'}
                </span>
                <span className="text-gold font-bold">{Math.round(explosionFactor * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explosionFactor}
                onChange={(e) => onExplosionChange(parseFloat(e.target.value))}
                className="w-full accent-gold cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
            </div>
          )}

          {/* View Toggles (Rotate & Wireframe) */}
          <div className="flex items-center gap-2 pt-1">
            {onToggleAutoRotate && (
              <button
                type="button"
                onClick={onToggleAutoRotate}
                className={`flex-1 py-1 px-2 border text-[10px] flex items-center justify-center gap-1.5 transition-all ${
                  autoRotate ? 'bg-gold/10 border-gold/40 text-gold' : 'bg-obsidian/40 border-white/10 text-concrete'
                }`}
              >
                <RotateCw className={`w-3 h-3 ${autoRotate ? 'animate-spin-slow text-gold' : ''}`} />
                <span>{autoRotate ? 'ORBIT: ON' : 'ORBIT: OFF'}</span>
              </button>
            )}
          </div>

          {/* Scroll hint indicator */}
          <div className="text-[9px] text-concrete/80 border-t border-white/10 pt-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span>{t.hero.hud.scrollHint}</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom HUD Line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Bottom Left: BIM Certification & Active Stage */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center gap-2.5 bg-charcoal/85 backdrop-blur-md px-3.5 py-2 border border-white/10 shadow-lg pointer-events-auto"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-offwhite font-bold">{bim}</span>
          <span className="text-white/20">/</span>
          <span className="text-gold font-semibold">{compYear}</span>
        </motion.div>

        {/* Bottom Right: Eurocode Certified Compliance Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="hidden md:flex items-center gap-2.5 bg-charcoal/85 backdrop-blur-md px-3.5 py-2 border border-white/10 shadow-lg pointer-events-auto"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-gold" />
          <span className="text-offwhite font-semibold">{t.hero.hud.eurocode}</span>
        </motion.div>
      </div>
    </div>
  );
}
