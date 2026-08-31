'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProcessStage } from '@/lib/types/content';
import {
  Compass,
  Layers,
  Cpu,
  HardHat,
  CheckCircle2,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const STAGE_ICONS = [
  <Compass key="1" className="w-5 h-5 text-gold" />,
  <Layers key="2" className="w-5 h-5 text-gold" />,
  <Cpu key="3" className="w-5 h-5 text-gold" />,
  <HardHat key="4" className="w-5 h-5 text-gold" />,
  <CheckCircle2 key="5" className="w-5 h-5 text-gold" />,
];

interface ProcessSectionProps {
  stages: ProcessStage[];
}

export function ProcessSection({ stages }: ProcessSectionProps) {
  const { t, language } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const currentStage = stages[activeStep] || stages[0];

  return (
    <section id="process" className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              04 / {t.process.badge}
            </span>
            <h2 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.process.heading}
            </h2>
          </div>
          <p className="font-mono text-xs text-concrete uppercase tracking-widest">
            {t.process.protocol}
          </p>
        </div>

        {/* 5-Stage Stepper Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
          {stages.map((stage, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = activeStep > idx;

            return (
              <button
                key={stage.id}
                onClick={() => setActiveStep(idx)}
                className={`p-4 text-left transition-all duration-300 border flex flex-col justify-between h-28 relative ${
                  isActive
                    ? 'bg-charcoal border-gold shadow-lg shadow-gold/5'
                    : 'bg-charcoal/40 border-white/10 hover:border-white/30 text-concrete'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-gold' : 'text-concrete'
                    }`}
                  >
                    {stage.number}
                  </span>
                  {STAGE_ICONS[idx]}
                </div>

                <div>
                  <span
                    className={`font-sans text-sm font-bold uppercase block tracking-tight ${
                      isActive ? 'text-offwhite' : 'text-concrete'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <span className="font-mono text-[10px] text-concrete/70 block truncate">
                    {stage.subtitle}
                  </span>
                </div>

                {/* Active Underline indicator */}
                {isActive && (
                  <motion.div
                    layoutId="stage-indicator"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Stage Detailed Focus Card */}
        <AnimatePresence mode="wait">
          {currentStage && (
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="p-8 sm:p-12 bg-charcoal/80 border border-white/10 relative overflow-hidden"
            >
              {/* Background large ghost number */}
              <div className="absolute right-6 bottom-0 font-mono text-[14rem] font-black text-white/5 leading-none pointer-events-none select-none">
                {currentStage.number}
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Stage Info */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 bg-gold/10 border border-gold/30 font-mono text-xs text-gold uppercase">
                      {t.process.stage} {currentStage.number}
                    </span>
                    <span className="font-mono text-xs text-concrete uppercase tracking-wider">
                      {currentStage.subtitle}
                    </span>
                  </div>

                  <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase text-offwhite tracking-tight">
                    {currentStage.title}
                  </h3>

                  <p className="font-sans text-base sm:text-lg text-concrete font-light leading-relaxed">
                    {currentStage.description}
                  </p>

                  {/* Stage navigation controls */}
                  <div className="flex items-center gap-4 pt-4">
                    <button
                      onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                      disabled={activeStep === 0}
                      className="px-4 py-2 bg-obsidian border border-white/10 text-concrete hover:text-offwhite disabled:opacity-30 font-mono text-xs uppercase"
                    >
                      {t.process.prevStage}
                    </button>
                    <button
                      onClick={() =>
                        setActiveStep((prev) => Math.min(stages.length - 1, prev + 1))
                      }
                      disabled={activeStep === stages.length - 1}
                      className="px-4 py-2 bg-gold text-obsidian font-mono text-xs font-bold uppercase hover:bg-gold-light transition-colors"
                    >
                      {t.process.nextStage}
                    </button>
                  </div>
                </div>

                {/* Stage Deliverables Panel */}
                <div className="lg:col-span-5 bg-obsidian/80 border border-white/10 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-gold uppercase tracking-widest">
                      {t.process.mandatoryDeliverables}
                    </span>
                    <Shield className="w-4 h-4 text-gold" />
                  </div>

                  <div className="space-y-2.5">
                    {currentStage.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 font-mono text-xs text-concrete p-2 bg-charcoal/40 border border-white/5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                        <span className="text-offwhite">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 text-[10px] font-mono text-concrete/70 border-t border-white/5 flex items-center justify-between">
                    <span>{t.process.qualityAssured}</span>
                    <span className="text-gold">SIGMA QA/QC</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
