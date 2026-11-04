'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CTAContent } from '@/lib/types/content';
import { MagneticButton } from '../ui/MagneticButton';
import { useLanguage } from '@/context/LanguageContext';

interface CTASectionProps {
  content?: CTAContent;
}

export function CTASection({ content }: CTASectionProps) {
  const { t } = useLanguage();

  const headline = t.cta.heading;
  const subheadline = t.cta.subtitle;
  const primaryText = t.cta.primaryBtn;
  const secondaryText = t.cta.secondaryBtn;

  return (
    <section className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      {/* Background Architectural Blueprint grid */}
      <div className="absolute inset-0 bg-grid-architectural opacity-30 pointer-events-none" />

      {/* Decorative Radial Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 relative z-10 text-center space-y-8">
        <span className="font-mono text-xs text-gold uppercase tracking-wider inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-charcoal/80 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span>{t.cta.badge}</span>
        </span>

        <h2 className="font-sans text-3xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight text-offwhite leading-[0.98]">
          {headline}
        </h2>

        <p className="font-sans text-base sm:text-xl text-concrete font-light max-w-2xl mx-auto leading-relaxed">
          {subheadline}
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <Link href={content?.primaryButtonLink || '/contact'}>
            <MagneticButton className="px-9 py-4 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest shadow-xl shadow-gold/10 rounded-lg">
              <span className="flex items-center gap-2">
                {primaryText}
                <ArrowRight className="w-4 h-4" />
              </span>
            </MagneticButton>
          </Link>

          <Link href={content?.secondaryButtonLink || '/contact'}>
            <MagneticButton className="px-8 py-4 bg-charcoal/80 hover:bg-white/10 text-offwhite font-mono text-xs uppercase tracking-widest border border-white/10 rounded-lg">
              <span>{secondaryText}</span>
            </MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
