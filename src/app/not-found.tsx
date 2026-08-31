'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-obsidian text-offwhite flex flex-col items-center justify-center p-6 relative overflow-hidden text-center">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-grid-architectural opacity-20 pointer-events-none" />

      {/* Watermark 404 */}
      <div className="absolute font-mono text-[22vw] font-black text-white/5 select-none pointer-events-none">
        404
      </div>

      <div className="max-w-lg space-y-6 relative z-10 p-8 border border-white/10 bg-charcoal/80 backdrop-blur-xl">
        <div className="w-12 h-12 mx-auto bg-gold/10 border border-gold/40 flex items-center justify-center">
          <Compass className="w-6 h-6 text-gold animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-gold uppercase tracking-widest block">
            {t.notFound.badge}
          </span>
          <h1 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-offwhite">
            {t.notFound.title}
          </h1>
          <p className="font-sans text-sm text-concrete leading-relaxed">
            {t.notFound.desc}
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link href="/projects">
            <MagneticButton className="px-6 py-3 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2">
              <span>{t.notFound.backProjects}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </Link>

          <Link href="/">
            <MagneticButton className="px-6 py-3 bg-obsidian hover:bg-white/10 text-offwhite border border-white/10 font-mono text-xs uppercase tracking-wider transition-colors flex items-center gap-2">
              <Home className="w-3.5 h-3.5 text-gold" />
              <span>{t.notFound.returnHome}</span>
            </MagneticButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
