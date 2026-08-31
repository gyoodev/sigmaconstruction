'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface PrivacyPageClientProps {
  content: string;
}

export function PrivacyPageClient({ content }: PrivacyPageClientProps) {
  const { language } = useLanguage();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-concrete hover:text-gold transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bg' ? 'ОБРАТНО КЪМ НАЧАЛОТО' : 'BACK TO HOME'}</span>
        </Link>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            {language === 'bg' ? 'ПРАВНА ИНФОРМАЦИЯ И GDPR' : 'LEGAL & REGULATORY DISCLOSURE'}
          </div>
          <h1 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
            {language === 'bg' ? 'ПОЛИТИКА ЗА ПОВЕРИТЕЛНОСТ' : 'PRIVACY POLICY'}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
        <div className="p-8 bg-charcoal/50 border border-white/10 whitespace-pre-line text-sm text-offwhite leading-loose font-sans">
          {content}
        </div>
      </div>
    </div>
  );
}
