'use client';

import React, { useEffect, useState } from 'react';
import {
  getContentSection,
  updateContentSection,
} from '@/lib/firebase/firestore';
import { INITIAL_TIMELINE, INITIAL_TEAM } from '@/lib/initial-data';
import { TimelineEvent, TeamMember } from '@/lib/types/content';
import { Save, Plus, Trash2, Calendar, Users } from 'lucide-react';

export default function AdminAboutContentPage() {
  const [timeline, setTimeline] = useState<TimelineEvent[]>(INITIAL_TIMELINE);
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const [tl, tm] = await Promise.all([
        getContentSection('timeline', INITIAL_TIMELINE),
        getContentSection('team', INITIAL_TEAM),
      ]);
      setTimeline(Array.isArray(tl) && tl.length > 0 ? tl : INITIAL_TIMELINE);
      setTeam(Array.isArray(tm) && tm.length > 0 ? tm : INITIAL_TEAM);
    }
    load();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await Promise.all([
        updateContentSection('timeline', timeline),
        updateContentSection('team', team),
      ]);
      showToast('About CMS content saved');
    } catch {
      alert('Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  const addTimelineEvent = () => {
    setTimeline([
      ...timeline,
      {
        id: `tl-${Date.now()}`,
        year: '2027',
        title: 'New Milestone Title',
        description: 'Milestone description...',
      },
    ]);
  };

  const removeTimelineEvent = (id: string) => {
    setTimeline(timeline.filter((t) => t.id !== id));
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
            ABOUT & TIMELINE CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Manage company historical timeline milestones and executive team members.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE CHANGES'}</span>
        </button>
      </div>

      {/* Timeline Section */}
      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gold" />
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              HISTORICAL TIMELINE (2010 — 2026)
            </span>
          </div>
          <button
            type="button"
            onClick={addTimelineEvent}
            className="px-3 py-1.5 bg-obsidian border border-white/10 hover:border-gold text-gold font-mono text-xs uppercase flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Year</span>
          </button>
        </div>

        <div className="space-y-4">
          {timeline.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 bg-obsidian border border-white/5 space-y-3 relative group"
            >
              <div className="flex items-center justify-between gap-4">
                <input
                  value={item.year}
                  onChange={(e) => {
                    const copy = [...timeline];
                    copy[idx].year = e.target.value;
                    setTimeline(copy);
                  }}
                  className="w-24 bg-charcoal border border-white/10 p-2 font-mono text-sm font-bold text-gold focus:border-gold focus:outline-none"
                />
                <input
                  value={item.title}
                  onChange={(e) => {
                    const copy = [...timeline];
                    copy[idx].title = e.target.value;
                    setTimeline(copy);
                  }}
                  placeholder="Milestone Title"
                  className="flex-1 bg-charcoal border border-white/10 p-2 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeTimelineEvent(item.id)}
                  className="p-2 text-concrete hover:text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <textarea
                rows={2}
                value={item.description}
                onChange={(e) => {
                  const copy = [...timeline];
                  copy[idx].description = e.target.value;
                  setTimeline(copy);
                }}
                className="w-full bg-charcoal border border-white/10 p-2 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
