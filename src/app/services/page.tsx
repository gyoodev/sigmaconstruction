import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedServices } from '@/lib/firebase/firestore';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { CTASection } from '@/components/sections/CTASection';
import { getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_PROCESS_STAGES, INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { HardHat, ShieldCheck, DraftingCompass, Building2, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering & Construction Services | Sigma Construction',
  description: 'Comprehensive general contracting, residential building, commercial towers, industrial logistics facilities, structural retrofits, and 3D BIM management.',
};

export const revalidate = 60;

export default async function ServicesPage() {
  const [services, processStages] = await Promise.all([
    getPublishedServices(),
    getContentSection('process', INITIAL_PROCESS_STAGES),
  ]);

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <DraftingCompass className="w-3.5 h-3.5" />
            DISCIPLINES & CAPABILITIES
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            SERVICES & EXPERTISE
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            From geotechnical ground breaking to 4D BIM digital twins, Sigma Construction provides integrated general contracting with surgical engineering precision.
          </p>
        </div>
      </div>

      {/* Main Interactive Services Component */}
      <ServicesSection services={services} />

      {/* Deep Dive Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="space-y-3 pb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-gold block">
            INTEGRATED DELIVERY MODEL
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            FULL SPECTRUM TECHNICAL EXCELLENCE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              ZERO DEFECT HANDOVER
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              Every phase is verified through automated laser scanning and concrete core testing prior to progress sign-off.
            </p>
          </div>

          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              DIRECT CRAFTSMANSHIP
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              In-house teams for structural steel fabrication, architectural exposed concrete, and high-precision envelope glazing.
            </p>
          </div>

          <div className="p-8 bg-charcoal/60 border border-white/10 space-y-4">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 flex items-center justify-center">
              <HardHat className="w-5 h-5 text-gold" />
            </div>
            <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              LIFETIME GUARANTEE
            </h3>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              10-year comprehensive structural warranty backed by continuous digital twin health monitoring.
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
