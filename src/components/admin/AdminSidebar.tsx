'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  HardHat,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  Mail,
  Settings,
  History,
  User,
  LogOut,
  ExternalLink,
  ChevronRight,
  Layers,
  Cpu,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

export function AdminSidebar({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, adminProfile, user } = useAuth();
  const { t, language } = useLanguage();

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

  const navSections = [
    {
      title: t.admin?.nav?.overview || 'OVERVIEW',
      items: [
        { label: t.admin?.nav?.dashboard || 'Dashboard', href: '/admin', icon: LayoutDashboard },
      ],
    },
    {
      title: t.admin?.nav?.contentManagement || 'CONTENT MANAGEMENT',
      items: [
        { label: t.admin?.nav?.projects || 'Projects', href: '/admin/projects', icon: Building2 },
        { label: t.admin?.nav?.services || 'Services', href: '/admin/services', icon: HardHat },
        { label: t.admin?.nav?.homepageCms || 'Homepage CMS', href: '/admin/content/homepage', icon: FileText },
        { label: t.admin?.nav?.aboutTimeline || 'About & Timeline', href: '/admin/content/about', icon: Compass },
        { label: t.admin?.nav?.processSteps || 'Process Steps', href: '/admin/content/process', icon: Layers },
        { label: t.admin?.nav?.technologyBim || (language === 'bg' ? 'Технологии & Иновации' : 'Technology & Innovations'), href: '/admin/content/technology', icon: Cpu },
      ],
    },
    {
      title: t.admin?.nav?.communications || 'COMMUNICATIONS',
      items: [
        { label: t.admin?.nav?.inquiries || 'Inquiries', href: '/admin/messages', icon: MessageSquare },
        { label: t.admin?.nav?.emailTemplates || 'Email Templates', href: '/admin/email-templates', icon: Mail },
      ],
    },
    {
      title: t.admin?.nav?.assetsSettings || 'ASSETS & SETTINGS',
      items: [
        { label: t.admin?.nav?.mediaLibrary || 'Media Library', href: '/admin/media', icon: ImageIcon },
        { label: t.admin?.nav?.generalSettings || 'General Settings', href: '/admin/settings/general', icon: Settings },
        { label: t.admin?.nav?.seoMetadata || 'SEO & Metadata', href: '/admin/settings/seo', icon: FileText },
        { label: t.admin?.nav?.navigationMenu || 'Navigation Menu', href: '/admin/settings/navigation', icon: Layers },
        { label: t.admin?.nav?.footerSettings || 'Footer Settings', href: '/admin/settings/footer', icon: FileText },
        { label: t.admin?.nav?.auditLog || 'Audit Activity Log', href: '/admin/activity-log', icon: History },
        { label: t.admin?.nav?.adminProfile || 'Administrator Profile', href: '/admin/settings/profile', icon: User },
      ],
    },
  ];

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-charcoal border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Sidebar Header */}
      <div>
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-7 h-7 bg-obsidian border border-gold/40 flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-gold">Σ</span>
            </div>
            <div>
              <span className="font-sans text-xs font-bold tracking-widest text-offwhite uppercase block">
                {language === 'bg' ? 'СИГМА CMS' : 'SIGMA CMS'}
              </span>
              <span className="font-mono text-[8px] tracking-widest text-gold uppercase block">
                {language === 'bg' ? 'АДМИН ПАНЕЛ 2026' : 'ADMIN PANEL 2026'}
              </span>
            </div>
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title={t.nav.liveSite}
            className="text-concrete hover:text-gold transition-colors p-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Navigation List */}
        <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold px-3 block">
                {section.title}
              </span>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== '/admin' && pathname.startsWith(item.href));
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 text-xs font-mono transition-colors ${
                        isActive
                          ? 'bg-gold/15 text-gold border-l-2 border-gold font-bold'
                          : 'text-concrete hover:bg-obsidian/50 hover:text-offwhite'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-concrete'}`} />
                        <span>{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-3 h-3 text-gold" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar Footer User Info & Logout */}
      <div className="p-4 border-t border-white/10 bg-obsidian/40 flex items-center justify-between">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-mono text-xs font-bold flex-shrink-0 relative">
            {avatarLetter}
            <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-charcoal animate-pulse" />
          </div>
          <div className="overflow-hidden text-xs space-y-0.5">
            <span className="font-sans font-bold text-offwhite block truncate">
              {username}
            </span>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-gold/10 border border-gold/30 rounded-xs font-mono text-[8px] font-bold text-gold uppercase tracking-wider shadow-sm shadow-gold/5">
              <ShieldCheck className="w-2.5 h-2.5 text-gold animate-pulse" />
              <span>{roleName}</span>
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          title={t.admin?.signOut || 'Log out of CMS'}
          className="p-2 text-concrete hover:text-rose-400 hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
