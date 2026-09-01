'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  ExternalLink,
  ShieldCheck,
  LogOut,
  Menu,
  Sparkles,
} from 'lucide-react';
import { LanguageToggle } from '@/components/layout/LanguageToggle';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useLanguage } from '@/context/LanguageContext';

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

export function AdminHeader({ onToggleSidebar }: AdminHeaderProps = {}) {
  const { adminProfile, user, logout } = useAuth();
  const { t, language } = useLanguage();

  // Resolve active username & role
  const username =
    adminProfile?.displayName ||
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Admin');

  const roleName = language === 'bg' ? 'АДМИНИСТРАТОР' : 'ADMIN';

  return (
    <header className="h-16 bg-charcoal border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile Menu Toggle & Context Indicator */}
      <div className="flex items-center gap-4">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-2 bg-obsidian hover:bg-white/10 text-offwhite border border-white/10 lg:hidden transition-colors"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-obsidian border border-white/5 font-mono text-xs text-concrete">
          <ShieldCheck className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span>{language === 'bg' ? 'СИСТЕМА: СИГМА CMS V1.0' : 'SYSTEM: SIGMA CMS V1.0'}</span>
        </div>
      </div>

      {/* Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* Language Toggle */}
        <LanguageToggle />

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* View Public Live Site */}
        <Link
          href="/"
          target="_blank"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 bg-obsidian hover:bg-white/5 border border-white/10 font-mono text-xs text-concrete hover:text-offwhite transition-colors"
          title="Open Public Site in New Tab"
        >
          <span>{t.nav.liveSite}</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        {/* Admin Badge & Logout */}
        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="flex flex-col items-end text-right">
            <span className="font-sans text-xs font-bold text-offwhite tracking-tight">
              {username}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 mt-0.5 bg-gold/10 border border-gold/30 rounded-xs font-mono text-[9px] font-bold text-gold uppercase tracking-wider shadow-sm shadow-gold/5">
              <ShieldCheck className="w-2.5 h-2.5 text-gold animate-pulse" />
              <span>{roleName}</span>
            </span>
          </div>

          <button
            onClick={() => logout()}
            className="p-2 bg-obsidian hover:bg-rose-950/60 hover:text-rose-400 text-concrete border border-white/10 transition-colors"
            title={t.admin?.signOut || 'Sign Out of CMS'}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
