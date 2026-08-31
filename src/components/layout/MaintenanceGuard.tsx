'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Wrench, Lock } from 'lucide-react';
import Link from 'next/link';

export function MaintenanceGuard({ children }: { children: React.ReactNode }) {
  const { settings, loading } = useSiteSettings();
  const { isAdmin } = useAuth();
  const { language } = useLanguage();
  const pathname = usePathname();

  // If maintenance mode is active, user is not admin, and not on /admin routes
  if (!loading && settings.maintenanceMode && !isAdmin && !pathname.startsWith('/admin')) {
    return (
      <div className="min-h-screen bg-obsidian text-offwhite flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-architectural opacity-20 pointer-events-none" />

        <div className="max-w-md w-full text-center space-y-6 relative z-10 p-8 border border-white/10 bg-charcoal/80 backdrop-blur-xl">
          <div className="w-12 h-12 mx-auto bg-gold/10 border border-gold/40 flex items-center justify-center">
            <Wrench className="w-6 h-6 text-gold animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              {language === 'bg'
                ? 'СИСТЕМНО ИЗВЕСТИЕ / ОБНОВЛЕНИЕ НА ИНФРАСТРУКТУРАТА'
                : 'SYSTEM NOTICE / INFRASTRUCTURE UPGRADE'}
            </span>
            <h1 className="font-sans text-2xl font-bold uppercase tracking-tight text-offwhite">
              {language === 'bg'
                ? 'ПЛАНИРАНА ПРОФИЛАКТИКА'
                : 'MAINTENANCE IN PROGRESS'}
            </h1>
            <p className="font-sans text-sm text-concrete leading-relaxed">
              {language === 'bg'
                ? 'Дигиталните системи на Сигма Строителство в момента преминават през планова профилактика и синхронизация на базата данни.'
                : 'Sigma Construction’s digital systems are currently undergoing scheduled structural maintenance and BIM database synchronization.'}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3 font-mono text-xs text-concrete">
            <div>
              {language === 'bg' ? 'ОЧАКВАНО ПРИКЛЮЧВАНЕ: 2026' : 'ESTIMATED COMPLETION: 2026'}
            </div>
            <Link
              href="/admin/login"
              className="inline-flex items-center justify-center gap-1.5 text-gold hover:underline pt-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{language === 'bg' ? 'CMS Вход за Администратори' : 'Admin Authentication'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
