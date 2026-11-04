'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from '@/components/layout/LanguageToggle';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import {
  LayoutDashboard,
  Building2,
  HardHat,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  Settings,
  History,
  User,
  LogOut,
  ExternalLink,
  ChevronDown,
  Layers,
  Cpu,
  Compass,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';
import { getContactMessages } from '@/lib/firebase/firestore';

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { adminProfile, user, logout } = useAuth();
  const { t, language } = useLanguage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contentDropdownOpen, setContentDropdownOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  const contentMenuRef = useRef<HTMLDivElement>(null);
  const settingsMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        contentMenuRef.current &&
        !contentMenuRef.current.contains(event.target as Node)
      ) {
        setContentDropdownOpen(false);
      }
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(event.target as Node)
      ) {
        setSettingsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch unread messages count for live badge
  useEffect(() => {
    async function loadUnreadCount() {
      try {
        const msgs = await getContactMessages();
        const unread = msgs.filter((m) => m.status === 'NEW').length;
        setUnreadCount(unread);
      } catch (err) {
        console.warn('Could not fetch unread count:', err);
      }
    }
    loadUnreadCount();
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setContentDropdownOpen(false);
    setSettingsDropdownOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    router.push('/admin/login');
  };

  // Resolve active username & role
  const username =
    adminProfile?.displayName ||
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Admin');

  const roleName = language === 'bg' ? 'АДМИНИСТРАТОР' : 'ADMIN';
  const avatarLetter = (username.charAt(0) || 'A').toUpperCase();

  const isContentActive = pathname.startsWith('/admin/content');
  const isSettingsActive =
    pathname.startsWith('/admin/settings') || pathname.startsWith('/admin/activity-log');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#13151A] border-b border-white/10 shadow-2xl">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2 lg:gap-4">
          {/* 1. Left: Brand Mark & Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin"
              className="flex items-center gap-3 group transition-transform hover:scale-[1.02]"
            >
              <div className="w-9 h-9 bg-obsidian border border-gold/40 flex items-center justify-center shadow-lg group-hover:border-gold transition-colors shrink-0">
                <span className="font-mono text-sm font-bold text-gold">Σ</span>
              </div>
              <div className="shrink-0">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-sm font-black tracking-widest text-offwhite uppercase">
                    SIGMA CMS
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-950/60 border border-emerald-700/50 font-mono text-[9px] text-emerald-400 font-bold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE DB
                  </span>
                </div>
                <span className="font-mono text-[9px] tracking-wider text-gold uppercase hidden xl:block">
                  {language === 'bg' ? 'АДМИНИСТРАТИВЕН ПАНЕЛ' : 'EXECUTIVE PORTAL'}
                </span>
              </div>
            </Link>
          </div>

          {/* 2. Center: Desktop Command Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0">
            {/* Dashboard */}
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                pathname === '/admin'
                  ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                  : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t.admin?.nav?.dashboard || (language === 'bg' ? 'Табло' : 'Dashboard')}</span>
            </Link>

            {/* Projects */}
            <Link
              href="/admin/projects"
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                pathname.startsWith('/admin/projects')
                  ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                  : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t.admin?.nav?.projects || (language === 'bg' ? 'Обекти' : 'Projects')}</span>
            </Link>

            {/* Services */}
            <Link
              href="/admin/services"
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                pathname.startsWith('/admin/services')
                  ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                  : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
              }`}
            >
              <HardHat className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t.admin?.nav?.services || (language === 'bg' ? 'Услуги' : 'Services')}</span>
            </Link>

            {/* Content CMS Dropdown */}
            <div className="relative shrink-0" ref={contentMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setContentDropdownOpen(!contentDropdownOpen);
                  setSettingsDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                  isContentActive
                    ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                    : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
                }`}
              >
                <FileText className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
                <span>{t.admin?.nav?.contentManagement || (language === 'bg' ? 'Съдържание' : 'Content')}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                    contentDropdownOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>

              {contentDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#181A20] border border-white/15 p-2 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 ring-1 ring-gold/20">
                  <div className="px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-gold border-b border-white/10 mb-1">
                    {language === 'bg' ? 'СТРУКТУРИРАНО СЪДЪРЖАНИЕ' : 'STRUCTURED CMS'}
                  </div>

                  <Link
                    href="/admin/content/homepage"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/content/homepage'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.homepageCms || 'Homepage CMS'}</span>
                  </Link>

                  <Link
                    href="/admin/content/about"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/content/about'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.aboutTimeline || 'About & Team'}</span>
                  </Link>

                  <Link
                    href="/admin/content/process"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/content/process'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.processSteps || 'Process Stages'}</span>
                  </Link>

                  <Link
                    href="/admin/content/technology"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/content/technology'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.technologyBim || (language === 'bg' ? 'Технологии & Иновации' : 'Technology & Innovations')}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Inquiries */}
            <Link
              href="/admin/messages"
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border relative shrink-0 ${
                pathname.startsWith('/admin/messages')
                  ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                  : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t.admin?.nav?.inquiries || (language === 'bg' ? 'Запитвания' : 'Inquiries')}</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 bg-gold text-obsidian rounded-full text-[10px] font-bold font-mono">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Media Library */}
            <Link
              href="/admin/media"
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                pathname.startsWith('/admin/media')
                  ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                  : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t.admin?.nav?.mediaLibrary || (language === 'bg' ? 'Медия' : 'Media')}</span>
            </Link>

            {/* Settings Dropdown */}
            <div className="relative shrink-0" ref={settingsMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setSettingsDropdownOpen(!settingsDropdownOpen);
                  setContentDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 text-[11px] xl:text-xs font-mono whitespace-nowrap transition-all border shrink-0 ${
                  isSettingsActive
                    ? 'bg-gold/15 text-gold border-gold/60 font-bold shadow-sm shadow-gold/10'
                    : 'text-concrete border-transparent hover:text-offwhite hover:bg-white/5'
                }`}
              >
                <Settings className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
                <span>{language === 'bg' ? 'Настройки' : 'Settings'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                    settingsDropdownOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>

              {settingsDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-[#181A20] border border-white/15 p-2 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 ring-1 ring-gold/20">
                  <div className="px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-gold border-b border-white/10 mb-1">
                    {language === 'bg' ? 'СИСТЕМНИ НАСТРОЙКИ' : 'SYSTEM SETTINGS'}
                  </div>

                  <Link
                    href="/admin/settings/general"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/settings/general'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <Settings className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.generalSettings || 'General Settings'}</span>
                  </Link>

                  <Link
                    href="/admin/settings/seo"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/settings/seo'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.seoMetadata || 'SEO & Metadata'}</span>
                  </Link>

                  <Link
                    href="/admin/settings/navigation"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/settings/navigation'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.navigationMenu || 'Navigation'}</span>
                  </Link>

                  <Link
                    href="/admin/settings/footer"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/settings/footer'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.footerSettings || 'Footer'}</span>
                  </Link>

                  <Link
                    href="/admin/activity-log"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/activity-log'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <History className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.auditLog || 'Audit Activity Log'}</span>
                  </Link>

                  <Link
                    href="/admin/settings/profile"
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-mono rounded-lg transition-colors ${
                      pathname === '/admin/settings/profile'
                        ? 'bg-gold/20 text-gold border-l-2 border-gold font-bold'
                        : 'text-offwhite hover:bg-white/10 hover:text-gold'
                    }`}
                  >
                    <User className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{t.admin?.nav?.adminProfile || 'Admin Profile'}</span>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* 3. Right: Toggles, Public Link, User Badge & Logout */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language & Theme Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <LanguageToggle />
              <ThemeToggle />
            </div>

            {/* Public Live Site Shortcut */}
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-obsidian hover:bg-white/5 border border-white/10 font-mono text-[11px] text-concrete hover:text-offwhite transition-colors shrink-0"
              title={t.nav.liveSite}
            >
              <span>{t.nav.liveSite}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            {/* User Profile Card & Role */}
            <div className="hidden sm:flex items-center gap-2.5 pl-2.5 xl:pl-3 border-l border-white/10 shrink-0">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-mono text-xs font-bold shrink-0 relative">
                {avatarLetter}
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-charcoal animate-pulse" />
              </div>
              <div className="flex flex-col items-start text-left shrink-0">
                <span className="font-sans text-xs font-bold text-offwhite tracking-tight truncate max-w-[100px] xl:max-w-[140px]">
                  {username}
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 mt-0.5 bg-gold/10 border border-gold/30 rounded-xs font-mono text-[8px] font-bold text-gold uppercase tracking-wider shadow-sm shadow-gold/5 shrink-0">
                  <ShieldCheck className="w-2.5 h-2.5 text-gold animate-pulse" />
                  <span>{roleName}</span>
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="p-1.5 xl:p-2 bg-obsidian hover:bg-rose-950/60 hover:text-rose-400 text-concrete border border-white/10 transition-colors shrink-0"
                title={t.admin?.signOut || 'Sign Out of CMS'}
              >
                <LogOut className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
              </button>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-obsidian hover:bg-white/10 text-offwhite border border-white/10 lg:hidden transition-colors shrink-0"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-gold" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Mobile Executive Command Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#14161C] px-6 py-6 space-y-6 animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-80px)] overflow-y-auto">
          {/* Mobile User Profile Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-mono text-xs font-bold relative">
                {avatarLetter}
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-charcoal animate-pulse" />
              </div>
              <div>
                <span className="font-sans text-sm font-bold text-offwhite block">
                  {username}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-gold/10 border border-gold/30 font-mono text-[9px] font-bold text-gold uppercase tracking-wider">
                  <ShieldCheck className="w-2.5 h-2.5 text-gold animate-pulse" />
                  <span>{roleName}</span>
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 bg-obsidian hover:bg-rose-950/60 hover:text-rose-400 text-concrete border border-white/10 text-xs font-mono uppercase flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.admin?.signOut || 'Exit'}</span>
            </button>
          </div>

          {/* Navigation Links Grid */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                {t.admin?.nav?.overview || 'OVERVIEW'}
              </span>
              <Link
                href="/admin"
                className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                  pathname === '/admin'
                    ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                    : 'bg-obsidian/40 text-concrete border-white/5'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-gold" />
                <span>{t.admin?.nav?.dashboard || 'Dashboard'}</span>
              </Link>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                {t.admin?.nav?.contentManagement || 'MANAGEMENT'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href="/admin/projects"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname.startsWith('/admin/projects')
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.projects || 'Projects'}</span>
                </Link>
                <Link
                  href="/admin/services"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname.startsWith('/admin/services')
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <HardHat className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.services || 'Services'}</span>
                </Link>
                <Link
                  href="/admin/content/homepage"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/content/homepage'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <FileText className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.homepageCms || 'Homepage CMS'}</span>
                </Link>
                <Link
                  href="/admin/content/about"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/content/about'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <Compass className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.aboutTimeline || 'About & Team'}</span>
                </Link>
                <Link
                  href="/admin/content/process"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/content/process'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <Layers className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.processSteps || 'Process Steps'}</span>
                </Link>
                <Link
                  href="/admin/content/technology"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/content/technology'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <Cpu className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.technologyBim || (language === 'bg' ? 'Технологии & Иновации' : 'Technology & Innovations')}</span>
                </Link>
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                {t.admin?.nav?.communications || 'COMMUNICATIONS & ASSETS'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href="/admin/messages"
                  className={`flex items-center justify-between p-2.5 font-mono text-xs border ${
                    pathname.startsWith('/admin/messages')
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-gold" />
                    <span>{t.admin?.nav?.inquiries || 'Inquiries'}</span>
                  </div>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 bg-gold text-obsidian font-bold text-[10px]">
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/admin/media"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname.startsWith('/admin/media')
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <ImageIcon className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.mediaLibrary || 'Media Library'}</span>
                </Link>
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                {t.admin?.nav?.assetsSettings || 'SETTINGS & SECURITY'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href="/admin/settings/general"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/settings/general'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <Settings className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.generalSettings || 'General Settings'}</span>
                </Link>
                <Link
                  href="/admin/settings/seo"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/settings/seo'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <FileText className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.seoMetadata || 'SEO'}</span>
                </Link>
                <Link
                  href="/admin/activity-log"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/activity-log'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <History className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.auditLog || 'Audit Log'}</span>
                </Link>
                <Link
                  href="/admin/settings/profile"
                  className={`flex items-center gap-3 p-2.5 font-mono text-xs border ${
                    pathname === '/admin/settings/profile'
                      ? 'bg-gold/15 text-gold border-gold/50 font-bold'
                      : 'bg-obsidian/40 text-concrete border-white/5'
                  }`}
                >
                  <User className="w-4 h-4 text-gold" />
                  <span>{t.admin?.nav?.adminProfile || 'Profile'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
