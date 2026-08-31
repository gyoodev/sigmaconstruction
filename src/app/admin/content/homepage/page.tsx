'use client';

import React, { useEffect, useState } from 'react';
import {
  getContentSection,
  updateContentSection,
} from '@/lib/firebase/firestore';
import {
  INITIAL_HERO_CONTENT,
  INITIAL_INTRO_CONTENT,
  INITIAL_CTA_CONTENT,
} from '@/lib/initial-data';
import { HeroContent, IntroContent, CTAContent } from '@/lib/types/content';
import { Save, CheckCircle, FileText, Sparkles } from 'lucide-react';

export default function AdminHomepageContentPage() {
  const [hero, setHero] = useState<HeroContent>(INITIAL_HERO_CONTENT);
  const [intro, setIntro] = useState<IntroContent>(INITIAL_INTRO_CONTENT);
  const [cta, setCta] = useState<CTAContent>(INITIAL_CTA_CONTENT);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const [h, i, c] = await Promise.all([
        getContentSection('hero', INITIAL_HERO_CONTENT),
        getContentSection('intro', INITIAL_INTRO_CONTENT),
        getContentSection('cta', INITIAL_CTA_CONTENT),
      ]);
      setHero(h);
      setIntro(i);
      setCta(c);
      setLoading(false);
    }
    load();
  }, []);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await Promise.all([
        updateContentSection('hero', hero),
        updateContentSection('intro', intro),
        updateContentSection('cta', cta),
      ]);
      showToast('Homepage CMS content saved successfully');
    } catch {
      alert('Failed to update content');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-gold uppercase">
        LOADING HOMEPAGE CMS...
      </div>
    );
  }

  return (
    <form onSubmit={handleSaveAll} className="space-y-8 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            HOMEPAGE STRUCTURED CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Modify public headline copy, HUD coordinates, and CTA prompts.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE HOMEPAGE CMS'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* 1. Hero 3D Section CMS */}
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              01 / HERO & 3D HUD COPY
            </span>
            <span className="font-mono text-[10px] text-concrete">HOMEPAGE HERO</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                EYEBROW / TECHNICAL LABEL
              </label>
              <input
                value={hero.eyebrow}
                onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                TITLE LINE 1
              </label>
              <input
                value={hero.titleLine1}
                onChange={(e) => setHero({ ...hero, titleLine1: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                TITLE LINE 2 (GOLD ACCENT)
              </label>
              <input
                value={hero.titleLine2}
                onChange={(e) => setHero({ ...hero, titleLine2: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-gold focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                SUBTITLE / SUPPORTING STATEMENT
              </label>
              <textarea
                rows={2}
                value={hero.subtitle}
                onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            {/* Technical HUD fields */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HUD COORDINATES
              </label>
              <input
                value={hero.hudCoordinates}
                onChange={(e) => setHero({ ...hero, hudCoordinates: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HUD STRUCTURAL SYSTEM
              </label>
              <input
                value={hero.hudStructuralSystem}
                onChange={(e) => setHero({ ...hero, hudStructuralSystem: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Intro Section CMS */}
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              02 / INTRODUCTION TYPOGRAPHY
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HEADLINE LINE 1
              </label>
              <input
                value={intro.headlineLine1}
                onChange={(e) => setIntro({ ...intro, headlineLine1: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HEADLINE LINE 2
              </label>
              <input
                value={intro.headlineLine2}
                onChange={(e) => setIntro({ ...intro, headlineLine2: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HEADLINE LINE 3 (GOLD)
              </label>
              <input
                value={intro.headlineLine3}
                onChange={(e) => setIntro({ ...intro, headlineLine3: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-gold focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                HEADLINE LINE 4 (GOLD)
              </label>
              <input
                value={intro.headlineLine4}
                onChange={(e) => setIntro({ ...intro, headlineLine4: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-gold focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                EDITORIAL BODY TEXT
              </label>
              <textarea
                rows={3}
                value={intro.body}
                onChange={(e) => setIntro({ ...intro, body: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 3. Call to Action CMS */}
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              03 / FULL-SCREEN CALL TO ACTION
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                CTA HEADLINE
              </label>
              <input
                value={cta.headline}
                onChange={(e) => setCta({ ...cta, headline: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                PRIMARY BUTTON TEXT
              </label>
              <input
                value={cta.primaryButtonText}
                onChange={(e) => setCta({ ...cta, primaryButtonText: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-gold focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                CTA SUBHEADLINE
              </label>
              <textarea
                rows={2}
                value={cta.subheadline}
                onChange={(e) => setCta({ ...cta, subheadline: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
