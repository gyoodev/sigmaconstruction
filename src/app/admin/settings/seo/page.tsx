'use client';

import React, { useEffect, useState } from 'react';
import { getSiteSettings, updateSiteSettings } from '@/lib/firebase/firestore';
import { INITIAL_SITE_SETTINGS } from '@/lib/initial-data';
import { SiteSettings } from '@/lib/types/settings';
import { Save, Globe, Activity } from 'lucide-react';

export default function AdminSeoSettingsPage() {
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
      setToast('SEO and analytics settings updated');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save SEO settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <div className="py-20 text-center font-mono text-xs text-gold">LOADING SEO SETTINGS...</div>;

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
            GLOBAL SEO & ANALYTICS CONFIGURATION
          </h1>
          <p className="font-mono text-xs text-concrete">
            Configure OpenGraph tags, JSON-LD structured schemas, and Google Analytics tracking.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE SEO CONFIG'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            DEFAULT METADATA & SOCIAL SHARING (OPEN GRAPH)
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                DEFAULT META TITLE
              </label>
              <input
                value={settings.defaultSeoTitle}
                onChange={(e) => setSettings({ ...settings, defaultSeoTitle: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                DEFAULT META DESCRIPTION
              </label>
              <textarea
                rows={3}
                value={settings.defaultSeoDescription}
                onChange={(e) => setSettings({ ...settings, defaultSeoDescription: e.target.value })}
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                DEFAULT SOCIAL SHARE IMAGE (OG:IMAGE URL)
              </label>
              <input
                value={settings.defaultOgImage || ''}
                onChange={(e) => setSettings({ ...settings, defaultOgImage: e.target.value })}
                placeholder="https://..."
                className="w-full bg-obsidian border border-white/10 p-3 font-sans text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
          <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            ANALYTICS & SEARCH ENGINE VERIFICATION
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                GOOGLE ANALYTICS MEASUREMENT ID
              </label>
              <input
                value={settings.googleAnalyticsId || ''}
                onChange={(e) => setSettings({ ...settings, googleAnalyticsId: e.target.value })}
                placeholder="G-XXXXXXXXXX"
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                GOOGLE TAG MANAGER CONTAINER ID
              </label>
              <input
                value={settings.googleTagManagerId || ''}
                onChange={(e) => setSettings({ ...settings, googleTagManagerId: e.target.value })}
                placeholder="GTM-XXXXXXX"
                className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
