'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AdminGuard } from '@/components/admin/AdminGuard';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAuthRoute =
    pathname === '/admin/login' ||
    pathname === '/admin/forgot-password' ||
    pathname === '/admin/reset-password';

  return (
    <AdminGuard>
      {isAuthRoute ? (
        <div className="min-h-screen bg-obsidian text-offwhite">{children}</div>
      ) : (
        <div className="min-h-screen bg-obsidian text-offwhite flex flex-col">
          {/* Persistent/Drawer Sidebar */}
          <AdminSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Backdrop for mobile drawer */}
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-30 bg-obsidian/80 backdrop-blur-sm lg:hidden"
            />
          )}

          {/* Main Content Area */}
          <div className="lg:pl-64 flex flex-col flex-1">
            <AdminHeader onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
            <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
              {children}
            </main>
          </div>
        </div>
      )}
    </AdminGuard>
  );
}
