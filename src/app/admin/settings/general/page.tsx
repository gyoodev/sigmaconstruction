'use client';

import React, { useEffect, useState } from 'react';
import { getSiteSettings, updateSiteSettings } from '@/lib/firebase/firestore';
import { INITIAL_SITE_SETTINGS } from '@/lib/initial-data';
import { SiteSettings } from '@/lib/types/settings';
import { Save, Wrench, Shield, CheckCircle, Database, RefreshCw, CheckCircle2, AlertTriangle, Key } from 'lucide-react';

export default function AdminGeneralSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<any | null>(null);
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
      setToast('General site settings updated successfully');
      setTimeout(() => setToast(null), 3000);
    } catch {
      alert('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSeedDatabase = async () => {
    if (!confirm('Populate/Seed all collections (Projects, Services, Content, Admin User) into Firestore?')) {
      return;
    }

    setIsSeeding(true);
    setSeedResult(null);
    try {
      const res = await fetch('/api/seed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminEmail: 'admin@sigmaconstruction.com',
          adminPassword: 'SigmaAdmin2026!',
        }),
      });
      const data = await res.json();
      setSeedResult(data);
      if (data.success) {
        setToast('Firestore collections populated successfully!');
      } else {
        setToast('Database seeding completed with warnings');
      }
      setTimeout(() => setToast(null), 4000);
    } catch (err: any) {
      setSeedResult({
        success: false,
        message: err.message || 'Failed to seed Firestore database',
      });
    } finally {
      setIsSeeding(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center font-mono text-xs text-gold">LOADING SETTINGS...</div>;
  }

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
            GENERAL WEBSITE SETTINGS
          </h1>
          <p className="font-mono text-xs text-concrete">
            Configure site metadata, executive contact coordinates, and global maintenance mode.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'SAVING...' : 'SAVE SETTINGS'}</span>
        </button>
      </div>

      {/* Database Auto-Population / Seed Section */}
      <div className="p-6 bg-charcoal border border-gold/30 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold/10 border border-gold/40 flex items-center justify-center text-gold flex-shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-sans text-base font-bold text-offwhite uppercase">
                FIRESTORE COLLECTIONS & ADMIN INITIALIZATION
              </h3>
              <p className="font-sans text-xs text-concrete">
                Automatically populate all collections, initial project records, services, structured CMS sections, and create the default administrator credentials.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSeedDatabase}
            disabled={isSeeding}
            className="px-6 py-3 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 flex-shrink-0 shadow-lg"
          >
            <RefreshCw className={`w-4 h-4 ${isSeeding ? 'animate-spin' : ''}`} />
            <span>{isSeeding ? 'SEEDING FIRESTORE...' : 'INITIALIZE ALL COLLECTIONS'}</span>
          </button>
        </div>

        {/* Credentials and Overview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-3.5 bg-obsidian border border-white/10 space-y-1">
            <span className="text-[10px] text-concrete block uppercase">ADMIN EMAIL</span>
            <span className="text-offwhite font-bold block">admin@sigmaconstruction.com</span>
          </div>
          <div className="p-3.5 bg-obsidian border border-white/10 space-y-1">
            <span className="text-[10px] text-concrete block uppercase">DEFAULT PASSWORD</span>
            <span className="text-gold font-bold block">SigmaAdmin2026!</span>
          </div>
          <div className="p-3.5 bg-obsidian border border-white/10 space-y-1">
            <span className="text-[10px] text-concrete block uppercase">COLLECTIONS SEEDED</span>
            <span className="text-emerald-400 font-bold block">10 SEPARATE COLLECTIONS</span>
          </div>
          <div className="p-3.5 bg-obsidian border border-white/10 space-y-1">
            <span className="text-[10px] text-concrete block uppercase">DIRECT API ENDPOINT</span>
            <span className="text-offwhite font-bold block">GET /api/seed</span>
          </div>
        </div>

        {/* Live Seed Result Banner */}
        {seedResult && (
          <div className={`p-4 border font-mono text-xs space-y-2 ${
            seedResult.success
              ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
              : 'bg-amber-950/40 border-amber-800 text-amber-300'
          }`}>
            <div className="flex items-center gap-2 font-bold uppercase">
              {seedResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
              <span>{seedResult.message}</span>
            </div>
            {seedResult.collectionsSeeded && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-white/10 text-[11px]">
                <div>Projects: <span className="font-bold text-white">{seedResult.collectionsSeeded.projects}</span></div>
                <div>Services: <span className="font-bold text-white">{seedResult.collectionsSeeded.services}</span></div>
                <div>Content: <span className="font-bold text-white">{seedResult.collectionsSeeded.content}</span></div>
                <div>Site Settings: <span className="font-bold text-white">{seedResult.collectionsSeeded.siteSettings}</span></div>
                <div>Admin User: <span className="font-bold text-white">{seedResult.collectionsSeeded.admins}</span></div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Maintenance Mode Callout */}
      <div className="p-6 bg-charcoal/90 border border-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gold/10 border border-gold/40 flex items-center justify-center text-gold flex-shrink-0">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-sans text-base font-bold text-offwhite uppercase">
              WEBSITE MAINTENANCE MODE
            </h3>
            <p className="font-sans text-xs text-concrete">
              When active, public visitors will see the maintenance notice while administrators retain full CMS access.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
            className="accent-gold w-5 h-5 cursor-pointer"
          />
          <label htmlFor="maintenanceMode" className="font-mono text-xs text-gold font-bold uppercase cursor-pointer">
            {settings.maintenanceMode ? 'ENABLED (ACTIVE)' : 'DISABLED (PUBLIC)'}
          </label>
        </div>
      </div>

      {/* General Site Information */}
      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
        <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
          IDENTITY & BRANDING
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              SITE / COMPANY NAME
            </label>
            <input
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              PRIMARY TAGLINE
            </label>
            <input
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-gold focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              SUPPORTING PHRASE
            </label>
            <input
              value={settings.supportingPhrase}
              onChange={(e) => setSettings({ ...settings, supportingPhrase: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-mono text-xs text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              LOGO TEXT
            </label>
            <input
              value={settings.logoText}
              onChange={(e) => setSettings({ ...settings, logoText: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm font-bold text-offwhite focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div className="p-6 bg-charcoal/80 border border-white/10 space-y-4">
        <h3 className="font-mono text-xs text-gold uppercase tracking-widest border-b border-white/10 pb-3">
          EXECUTIVE CONTACT COORDINATES
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              CONTACT EMAIL
            </label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              PHONE NUMBER
            </label>
            <input
              value={settings.contactPhone}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              PHYSICAL HEADQUARTERS ADDRESS
            </label>
            <input
              value={settings.contactAddress}
              onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
