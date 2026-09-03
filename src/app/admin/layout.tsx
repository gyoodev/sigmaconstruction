'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AdminGuard } from '@/components/admin/AdminGuard';
import { AdminHeader } from '@/components/admin/AdminHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthRoute =
    pathname === '/admin/login' ||
    pathname === '/admin/forgot-password' ||
    pathname === '/admin/reset-password';

  return (
    <AdminGuard>
      {isAuthRoute ? (
        <div className="min-h-screen bg-obsidian text-offwhite">{children}</div>
      ) : (
        <div className="min-h-screen bg-obsidian text-offwhite flex flex-col selection:bg-gold selection:text-obsidian">
          {/* Executive Top Command Navbar (Replacing Sidebar) */}
          <AdminHeader />

          {/* Main Workspace Area */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
            {children}
          </main>

          {/* Footer Status Bar */}
          <footer className="border-t border-white/5 bg-charcoal/40 py-4 px-6 sm:px-8 font-mono text-[10px] text-concrete flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>SIGMA CONSTRUCTION CMS PORTAL • REAL-TIME FIRESTORE SYNCHRONIZATION</span>
            </div>
            <div className="text-concrete/60">
              VERSION 2.4.0 • HIGH-SECURITY EXECUTIVE ENVIRONMENT
            </div>
          </footer>
        </div>
      )}
    </AdminGuard>
  );
}
