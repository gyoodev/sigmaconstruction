'use client';

import React, { useEffect, useState } from 'react';
import {
  getContentSection,
  updateContentSection,
} from '@/lib/firebase/firestore';
import { INITIAL_PROCESS_STAGES } from '@/lib/initial-data';
import { ProcessStage } from '@/lib/types/content';
import { Save, Layers } from 'lucide-react';

export default function AdminProcessContentPage() {
  const [stages, setStages] = useState<ProcessStage[]>(INITIAL_PROCESS_STAGES);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getContentSection('process', INITIAL_PROCESS_STAGES);
      setStages(Array.isArray(data) && data.length > 0 ? data : INITIAL_PROCESS_STAGES);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateContentSection('process', stages);
      setToast('Process stages updated successfully');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save process stages');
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
            PROCESS & METHODOLOGY CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Modify the 5 signature construction stages and required deliverables.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE STAGES'}</span>
        </button>
      </div>

      <div className="space-y-6">
        {stages.map((stg, idx) => (
          <div key={stg.id} className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="font-mono text-xl font-black text-gold">{stg.number}</span>
              <input
                value={stg.title}
                onChange={(e) => {
                  const copy = [...stages];
                  copy[idx].title = e.target.value;
                  setStages(copy);
                }}
                className="bg-obsidian border border-white/10 p-2 font-sans font-bold text-sm text-offwhite focus:border-gold focus:outline-none"
              />
              <input
                value={stg.subtitle}
                onChange={(e) => {
                  const copy = [...stages];
                  copy[idx].subtitle = e.target.value;
                  setStages(copy);
                }}
                placeholder="Stage Subtitle"
                className="flex-1 bg-obsidian border border-white/10 p-2 font-mono text-xs text-concrete focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                DESCRIPTION
              </label>
              <textarea
                rows={2}
                value={stg.description}
                onChange={(e) => {
                  const copy = [...stages];
                  copy[idx].description = e.target.value;
                  setStages(copy);
                }}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                DELIVERABLES (COMMA SEPARATED)
              </label>
              <input
                value={stg.deliverables.join(', ')}
                onChange={(e) => {
                  const copy = [...stages];
                  copy[idx].deliverables = e.target.value.split(',').map((s) => s.trim());
                  setStages(copy);
                }}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-gold focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
