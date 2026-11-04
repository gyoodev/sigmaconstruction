'use client';

import React, { useEffect, useState } from 'react';
import {
  getContentSection,
  updateContentSection,
} from '@/lib/firebase/firestore';
import { INITIAL_TECH_HIGHLIGHTS } from '@/lib/initial-data';
import { TechHighlight } from '@/lib/types/content';
import { Save, Cpu } from 'lucide-react';

export default function AdminTechContentPage() {
  const [highlights, setHighlights] = useState<TechHighlight[]>(INITIAL_TECH_HIGHLIGHTS);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getContentSection('technology', INITIAL_TECH_HIGHLIGHTS);
      setHighlights(Array.isArray(data) && data.length > 0 ? data : INITIAL_TECH_HIGHLIGHTS);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateContentSection('technology', highlights);
      setToast('Technology highlights saved');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
            TECHNOLOGY & INNOVATION CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Manage 3D GPS machine control, thermal mat profiling, and dynamic compaction lab testing.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE HIGHLIGHTS'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {highlights.map((item, idx) => (
          <div key={item.id} className="p-6 bg-charcoal/80 border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <input
                value={item.tag}
                onChange={(e) => {
                  const copy = [...highlights];
                  copy[idx].tag = e.target.value;
                  setHighlights(copy);
                }}
                className="bg-obsidian border border-white/10 p-1.5 font-mono text-[10px] text-gold uppercase focus:border-gold focus:outline-none"
              />
              <input
                value={item.metrics}
                onChange={(e) => {
                  const copy = [...highlights];
                  copy[idx].metrics = e.target.value;
                  setHighlights(copy);
                }}
                className="bg-obsidian border border-white/10 p-1.5 font-mono text-xs text-emerald-400 font-bold focus:border-gold focus:outline-none text-right"
              />
            </div>

            <input
              value={item.title}
              onChange={(e) => {
                const copy = [...highlights];
                copy[idx].title = e.target.value;
                setHighlights(copy);
              }}
              className="w-full bg-obsidian border border-white/10 p-2.5 font-sans font-bold text-sm text-offwhite focus:border-gold focus:outline-none"
            />

            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => {
                const copy = [...highlights];
                copy[idx].description = e.target.value;
                setHighlights(copy);
              }}
              className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-concrete focus:border-gold focus:outline-none"
            />
          </div>
        ))}
      </div>
    </form>
  );
}
