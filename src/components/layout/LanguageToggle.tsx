'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`inline-flex items-center bg-charcoal border border-white/10 p-0.5 font-mono text-[11px] ${className}`}>
      <button
        type="button"
        onClick={() => setLanguage('bg')}
        className={`px-2 py-1 transition-colors uppercase ${
          language === 'bg'
            ? 'bg-gold text-obsidian font-bold shadow-xs'
            : 'text-concrete hover:text-offwhite'
        }`}
        title="Български език (Основен)"
      >
        БГ
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 transition-colors uppercase ${
          language === 'en'
            ? 'bg-gold text-obsidian font-bold shadow-xs'
            : 'text-concrete hover:text-offwhite'
        }`}
        title="English Translation"
      >
        EN
      </button>
    </div>
  );
}
