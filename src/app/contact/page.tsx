import React from 'react';
import { Metadata } from 'next';
import { ContactFormClient } from './ContactFormClient';
import { MessageSquare, ShieldCheck, HardHat } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Start a Capital Project & Consultation | Sigma Construction',
  description: 'Submit an RFP or request an engineering consultation with Sigma Construction. Turnkey general contracting, commercial development, and bespoke luxury residences.',
};

export default function ContactPage() {
  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen pb-24">
      {/* Contact Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <MessageSquare className="w-3.5 h-3.5" />
            REQUEST FOR PROPOSAL (RFP) / CONSULTATION
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            START A PROJECT
          </h1>
          <p className="font-sans text-lg text-concrete font-light max-w-2xl leading-relaxed">
            Begin the conversation with our structural directors. We review all geotechnical data, architectural plans, and preliminary budgets with strict commercial confidentiality.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <ContactFormClient />
      </div>
    </div>
  );
}
