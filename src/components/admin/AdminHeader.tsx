'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  ExternalLink,
  ShieldCheck,
  LogOut,
  Menu,
} from 'lucide-react';
import { LanguageToggle } from '@/components/layout/LanguageToggle';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { useLanguage } from '@/context/LanguageContext';

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

export function AdminHeader({ onToggleSidebar }: AdminHeaderProps = {}) {
  const { adminProfile, logout } = useAuth();
  const { t, language } = useLanguage();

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
          <ShieldCheck className="w-3.5 h-3.5 text-gold" />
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
          <div className="flex flex-col text-right">
            <span className="font-sans text-xs font-bold text-offwhite">
              {adminProfile?.displayName || 'Administrator'}
            </span>
            <span className="font-mono text-[9px] text-gold uppercase tracking-wider">
              {adminProfile?.role || 'ADMIN'}
            </span>
          </div>

          <button
            onClick={() => logout()}
            className="p-2 bg-obsidian hover:bg-rose-950/60 hover:text-rose-400 text-concrete border border-white/10 transition-colors"
            title="Sign Out of CMS"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
