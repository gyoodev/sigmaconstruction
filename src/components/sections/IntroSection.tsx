'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IntroContent } from '@/lib/types/content';
import { useLanguage } from '@/context/LanguageContext';

interface IntroSectionProps {
  content?: IntroContent;
}

export function IntroSection({ content }: IntroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const line1 = language === 'bg' ? t.intro.headline1 : (content?.headlineLine1 || t.intro.headline1);
  const line2 = language === 'bg' ? t.intro.headline2 : (content?.headlineLine2 || t.intro.headline2);
  const line3 = language === 'bg' ? t.intro.headline3 : (content?.headlineLine3 || t.intro.headline3);
  const line4 = language === 'bg' ? t.intro.headline4 : (content?.headlineLine4 || t.intro.headline4);
  const bodyText = language === 'bg' ? t.intro.body : (content?.body || t.intro.body);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Number and Category Identifier */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-gold uppercase tracking-widest">
                01 / {t.intro.eyebrow}
              </span>
            </div>
            <div className="h-[1px] w-24 bg-gold/40" />
            <p className="font-mono text-[11px] text-concrete uppercase tracking-wider leading-relaxed pt-2">
              {t.intro.ipd}
              <br />
              {t.intro.fea}
            </p>
          </div>

          {/* Right Column: Massive Headline & Narrative */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div style={{ y }} className="space-y-2">
              <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[1.05] text-offwhite">
                <span className="block">{line1}</span>
                <span className="block text-concrete/70">{line2}</span>
                <span className="block text-gold">{line3}</span>
                <span className="block text-offwhite">{line4}</span>
              </h2>
            </motion.div>

            <p className="font-sans text-base sm:text-xl text-concrete font-light leading-relaxed max-w-2xl">
              {bodyText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
