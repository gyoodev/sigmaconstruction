import React from 'react';
import { Metadata } from 'next';
import { getSiteSettings } from '@/lib/firebase/firestore';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sigma Construction',
  description: 'Sigma Construction data privacy principles, GDPR compliance, and user rights.',
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-concrete hover:text-gold transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO HOME</span>
        </Link>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            LEGAL & REGULATORY DISCLOSURE
          </div>
          <h1 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-tight text-offwhite">
            PRIVACY POLICY
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12">
        <div className="prose prose-invert max-w-none text-concrete space-y-6 font-sans leading-relaxed">
          <div className="p-6 bg-charcoal/50 border border-white/10 whitespace-pre-line text-sm text-offwhite leading-loose font-sans">
            {settings.privacyPolicy}
          </div>
        </div>
      </div>
    </div>
  );
}
