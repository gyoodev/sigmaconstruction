'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface PrivacyPageClientProps {
  content?: string;
}

export function PrivacyPageClient({ content }: PrivacyPageClientProps) {
  const { t, language } = useLanguage();

  const legalContent = content && content.length > 50 ? content : t.legal.privacyContent;

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-concrete hover:text-gold transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.legal.backHome}</span>
        </Link>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.legal.privacyBadge}
          </div>
          <h1 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
            {t.legal.privacyTitle}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
        <div className="p-8 sm:p-12 bg-charcoal border border-white/10 whitespace-pre-line text-sm sm:text-base text-offwhite leading-loose font-sans shadow-xl">
          {legalContent}
        </div>
      </div>
    </div>
  );
}
