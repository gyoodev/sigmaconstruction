'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, ShieldCheck, Lock, Save, Key } from 'lucide-react';

export default function AdminProfilePage() {
  const { adminProfile, user } = useAuth();
  const [displayName, setDisplayName] = useState(adminProfile?.displayName || 'Master Administrator');
  const [email] = useState(adminProfile?.email || user?.email || 'admin@sigmaconstruction.com');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToast('Admin profile updated successfully');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-8 pb-20">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl">
          {toast}
        </div>
      )}

      <div className="border-b border-white/10 pb-6">
        <h1 className="font-sans text-2xl font-black uppercase tracking-tight text-offwhite">
          ADMINISTRATOR PROFILE
        </h1>
        <p className="font-mono text-xs text-concrete">
          Manage your executive credentials and security status.
        </p>
      </div>

      <div className="max-w-2xl bg-charcoal/80 border border-white/10 p-8 space-y-6">
        {/* Role Banner */}
        <div className="p-4 bg-obsidian border border-gold/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-gold" />
            <div>
              <span className="font-sans text-sm font-bold text-offwhite uppercase block">
                SYSTEM ROLE: ADMINISTRATOR
              </span>
              <span className="font-mono text-[10px] text-concrete">
                FULL CMS PRIVILEGES • FIREBASE CLAIMS ACTIVE
              </span>
            </div>
          </div>
          <span className="font-mono text-[10px] text-gold uppercase px-2 py-0.5 border border-gold/30 bg-gold/10">
            IMMUTABLE ROLE
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              DISPLAY NAME
            </label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              AUTHENTICATED ADMIN EMAIL
            </label>
            <input
              value={email}
              disabled
              className="w-full bg-obsidian/50 border border-white/5 p-3 font-mono text-xs text-concrete cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
              UPDATE PASSWORD (OPTIONAL)
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to retain current password"
              className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="px-6 py-2.5 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>SAVE PROFILE CHANGES</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
