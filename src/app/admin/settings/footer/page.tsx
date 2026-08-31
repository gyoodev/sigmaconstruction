'use client';

import React, { useEffect, useState } from 'react';
import { getSiteSettings, updateSiteSettings } from '@/lib/firebase/firestore';
import { INITIAL_SITE_SETTINGS } from '@/lib/initial-data';
import { SiteSettings } from '@/lib/types/settings';
import { Save } from 'lucide-react';

export default function AdminFooterSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getSiteSettings();
      setSettings(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateSiteSettings(settings);
      setToast('Footer settings updated successfully');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save footer settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <div className="py-20 text-center font-mono text-xs text-gold">LOADING FOOTER SETTINGS...</div>;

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
            FOOTER & SOCIAL CHANNELS CMS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Modify footer descriptions, social account URLs, and legal policies.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE FOOTER'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
            FOOTER NARRATIVE & STATEMENTS
          </h3>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              FOOTER MISSION STATEMENT
            </label>
            <textarea
              rows={3}
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Social Accounts */}
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
            OFFICIAL SOCIAL MEDIA CHANNELS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                INSTAGRAM URL
              </label>
              <input
                value={settings.instagramUrl || ''}
                onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                LINKEDIN URL
              </label>
              <input
                value={settings.linkedinUrl || ''}
                onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                FACEBOOK URL
              </label>
              <input
                value={settings.facebookUrl || ''}
                onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                YOUTUBE URL
              </label>
              <input
                value={settings.youtubeUrl || ''}
                onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-2.5 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
