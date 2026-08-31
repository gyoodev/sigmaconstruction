'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isAuthRoute = pathname === '/admin/login' || pathname === '/admin/forgot-password' || pathname === '/admin/reset-password';

  useEffect(() => {
    if (!loading && !isAdmin && !isAuthRoute) {
      router.push('/admin/login');
    }
  }, [isAdmin, loading, isAuthRoute, router]);

  if (isAuthRoute) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          <span className="font-mono text-xs text-gold uppercase tracking-widest">
            AUTHENTICATING ADMIN ACCESS...
          </span>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return <>{children}</>;
}
