'use client';

import React from 'react';
import { Service } from '@/lib/types/service';
import { ProcessStage } from '@/lib/types/content';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { HardHat, ShieldCheck, DraftingCompass, Building2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ServicesPageClientProps {
  services: Service[];
  processStages: ProcessStage[];
}

export function ServicesPageClient({ services, processStages }: ServicesPageClientProps) {
  const { t } = useLanguage();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <DraftingCompass className="w-3.5 h-3.5" />
            {t.services.headerBadge}
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            {t.services.headerTitle}
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            {t.services.headerDesc}
          </p>
        </div>
      </div>

      {/* Main Interactive Services Component */}
      <ServicesSection services={services} />

      {/* Deep Dive Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="space-y-3 pb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-gold block">
            {t.services.modelBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            {t.services.modelTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              {t.services.zeroDefectTitle}
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              {t.services.zeroDefectDesc}
            </p>
          </div>

          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              {t.services.directCraftTitle}
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              {t.services.directCraftDesc}
            </p>
          </div>

          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <HardHat className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              {t.services.warrantyTitle}
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              {t.services.warrantyDesc}
            </p>
          </div>
        </div>
      </div>

      {/* 5-Stage Process */}
      <ProcessSection stages={processStages} />

      {/* Bottom CTA */}
      <CTASection content={INITIAL_CTA_CONTENT} />
    </div>
  );
}
