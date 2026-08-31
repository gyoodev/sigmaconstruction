'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PhoneCall, Mail } from 'lucide-react';
import { CTAContent } from '@/lib/types/content';
import { MagneticButton } from '../ui/MagneticButton';
import { useLanguage } from '@/context/LanguageContext';

interface CTASectionProps {
  content?: CTAContent;
}

export function CTASection({ content }: CTASectionProps) {
  const { t, language } = useLanguage();

  const headline = language === 'bg' ? t.cta.heading : (content?.headline || t.cta.heading);
  const subheadline = language === 'bg' ? t.cta.subtitle : (content?.subheadline || t.cta.subtitle);
  const primaryText = language === 'bg' ? t.cta.primaryBtn : (content?.primaryButtonText || t.cta.primaryBtn);

  return (
    <section className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      {/* Background Architectural Blueprint grid */}
      <div className="absolute inset-0 bg-grid-architectural opacity-30 pointer-events-none" />

      {/* Decorative Radial Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 relative z-10 text-center space-y-8">
        <span className="font-mono text-xs text-gold uppercase tracking-widest inline-block px-3 py-1 bg-charcoal border border-white/10">
          07 / {t.cta.badge}
        </span>

        <h2 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-offwhite leading-[0.95]">
          {headline}
        </h2>

        <p className="font-sans text-base sm:text-xl text-concrete font-light max-w-2xl mx-auto leading-relaxed">
          {subheadline}
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <Link href={content?.primaryButtonLink || '/contact'}>
            <MagneticButton className="px-10 py-5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest shadow-xl shadow-gold/10">
              <span className="flex items-center gap-2">
                {primaryText}
                <ArrowRight className="w-4 h-4" />
              </span>
            </MagneticButton>
          </Link>

          <Link href={content?.secondaryButtonLink || '/contact'}>
            <MagneticButton className="px-8 py-5 bg-charcoal hover:bg-white/10 text-offwhite font-mono text-xs uppercase tracking-widest border border-white/10">
              <span>{t.cta.secondaryBtn}</span>
            </MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
