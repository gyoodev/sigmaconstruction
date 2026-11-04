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
  Shield,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const STAGE_ICONS = [
  <Compass key="1" className="w-4 h-4" />,
  <Layers key="2" className="w-4 h-4" />,
  <Cpu key="3" className="w-4 h-4" />,
  <HardHat key="4" className="w-4 h-4" />,
  <CheckCircle2 key="5" className="w-4 h-4" />,
];

interface ProcessSectionProps {
  stages: ProcessStage[];
}

export function ProcessSection({ stages }: ProcessSectionProps) {
  const { t, language } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const currentStage = stages[activeStep] || stages[0];

  return (
    <section id="process" className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              {t.process.badge}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.process.heading}
            </h2>
          </div>
          <p className="font-mono text-xs text-concrete uppercase tracking-widest">
            {t.process.protocol}
          </p>
        </div>

        {/* Streamlined Stepper Pipeline */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {stages.map((stage, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-xl text-left transition-all duration-300 border flex flex-col justify-between relative group ${
                  isActive
                    ? 'bg-charcoal border-gold text-offwhite shadow-lg shadow-gold/5'
                    : 'bg-charcoal/30 border-white/10 hover:border-white/20 text-concrete'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-gold' : 'text-concrete'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-gold/15 text-gold' : 'text-concrete group-hover:text-offwhite'}`}>
                    {STAGE_ICONS[idx]}
                  </div>
                </div>

                <div>
                  <span
                    className={`font-sans text-xs font-bold uppercase block tracking-tight truncate ${
                      isActive ? 'text-offwhite' : 'text-concrete group-hover:text-offwhite'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <span className="font-mono text-[10px] text-concrete/60 block truncate mt-0.5">
                    {stage.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Stage Detailed Focus Card */}
        <AnimatePresence mode="wait">
          {currentStage && (
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="p-8 sm:p-12 rounded-2xl bg-charcoal/50 border border-white/10 relative overflow-hidden"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Stage Info */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-gold/10 border border-gold/30 rounded-full font-mono text-xs text-gold uppercase font-semibold">
                      {t.process.stage} {currentStage.number}
                    </span>
                    <span className="font-mono text-xs text-concrete uppercase tracking-wider">
                      {currentStage.subtitle}
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl sm:text-4xl font-black uppercase text-offwhite tracking-tight">
                    {currentStage.title}
                  </h3>

                  <p className="font-sans text-base sm:text-lg text-concrete font-light leading-relaxed">
                    {currentStage.description}
                  </p>

                  {/* Stage navigation controls */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                      disabled={activeStep === 0}
                      className="px-4 py-2.5 rounded-lg bg-obsidian border border-white/10 text-concrete hover:text-offwhite disabled:opacity-30 font-mono text-xs uppercase flex items-center gap-2 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t.process.prevStage}</span>
                    </button>
                    <button
                      onClick={() =>
                        setActiveStep((prev) => Math.min(stages.length - 1, prev + 1))
                      }
                      disabled={activeStep === stages.length - 1}
                      className="px-5 py-2.5 rounded-lg bg-gold text-obsidian font-mono text-xs font-bold uppercase hover:bg-gold-light transition-colors flex items-center gap-2 shadow-md shadow-gold/10"
                    >
                      <span>{t.process.nextStage}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Stage Deliverables Panel */}
                <div className="lg:col-span-5 bg-obsidian/70 border border-white/10 rounded-xl p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-gold uppercase tracking-widest font-semibold">
                      {t.process.mandatoryDeliverables}
                    </span>
                    <Shield className="w-4 h-4 text-gold" />
                  </div>

                  <div className="space-y-2.5">
                    {currentStage.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 font-mono text-xs text-concrete p-2.5 rounded-lg bg-charcoal/30 border border-white/5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                        <span className="text-offwhite">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 text-[11px] font-mono text-concrete/70 border-t border-white/5 flex items-center justify-between">
                    <span>{t.process.qualityAssured}</span>
                    <span className="text-gold font-bold">SIGMA QA/QC</span>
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
