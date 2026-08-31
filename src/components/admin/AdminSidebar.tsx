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
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface NavSection {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

const SIDEBAR_SECTIONS: NavSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    ],
  },
  {
    title: 'CONTENT MANAGEMENT',
    items: [
      { label: 'Projects', href: '/admin/projects', icon: Building2 },
      { label: 'Services', href: '/admin/services', icon: HardHat },
      { label: 'Homepage CMS', href: '/admin/content/homepage', icon: FileText },
      { label: 'About & Timeline', href: '/admin/content/about', icon: Compass },
      { label: 'Process Steps', href: '/admin/content/process', icon: Layers },
      { label: 'Technology / BIM', href: '/admin/content/technology', icon: Cpu },
    ],
  },
  {
    title: 'COMMUNICATIONS',
    items: [
      { label: 'Inquiries', href: '/admin/messages', icon: MessageSquare },
      { label: 'Email Templates', href: '/admin/email-templates', icon: Mail },
    ],
  },
  {
    title: 'ASSETS & SETTINGS',
    items: [
      { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
      { label: 'General Settings', href: '/admin/settings/general', icon: Settings },
      { label: 'SEO & Metadata', href: '/admin/settings/seo', icon: FileText },
      { label: 'Navigation Menu', href: '/admin/settings/navigation', icon: Layers },
      { label: 'Footer Settings', href: '/admin/settings/footer', icon: FileText },
      { label: 'Audit Activity Log', href: '/admin/activity-log', icon: History },
      { label: 'Administrator Profile', href: '/admin/settings/profile', icon: User },
    ],
  },
];

export function AdminSidebar({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, adminProfile } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push('/admin/login');
  };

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
                SIGMA CMS
              </span>
              <span className="font-mono text-[8px] tracking-widest text-gold uppercase block">
                ADMIN PANEL 2026
              </span>
            </div>
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View live public website"
            className="text-concrete hover:text-gold transition-colors p-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Navigation List */}
        <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          {SIDEBAR_SECTIONS.map((section, idx) => (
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
          <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-mono text-xs font-bold flex-shrink-0">
            A
          </div>
          <div className="overflow-hidden text-xs">
            <span className="font-sans font-medium text-offwhite block truncate">
              {adminProfile?.displayName || 'Administrator'}
            </span>
            <span className="font-mono text-[9px] text-gold uppercase tracking-wider block">
              ROLE: ADMIN
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          title="Log out of CMS"
          className="p-2 text-concrete hover:text-rose-400 transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
