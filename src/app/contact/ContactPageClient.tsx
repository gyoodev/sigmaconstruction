'use client';

import React from 'react';
import { ContactFormClient } from './ContactFormClient';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function ContactPageClient() {
  const { t } = useLanguage();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen pb-24">
      {/* Contact Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10 mb-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <MessageSquare className="w-3.5 h-3.5" />
            {t.contact.badge}
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            {t.contact.heading}
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <ContactFormClient />
      </div>
    </div>
  );
}
