'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const pathname = usePathname();
  const { settings } = useSiteSettings();
  const { t, language } = useLanguage();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="relative bg-obsidian border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Subtle architectural background watermark */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-5 font-mono text-[14vw] font-black leading-none text-white select-none translate-y-10">
        {language === 'bg' ? 'СИГМА' : 'SIGMA'}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-charcoal border border-gold/40 flex items-center justify-center">
                  <span className="font-mono text-sm font-bold text-gold">Σ</span>
                </div>
                <span className="font-sans text-xl font-bold tracking-widest text-offwhite uppercase">
                  {t.brand.name}
                </span>
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-gold">
                {t.brand.tagline}
              </p>
              <p className="font-sans text-sm text-concrete max-w-sm leading-relaxed">
                {t.brand.manifesto}
              </p>
            </div>

            <div className="pt-8 flex items-center gap-2 font-mono text-[11px] text-concrete">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{language === 'bg' ? 'ЦЕНТРАЛА: СОФИЯ / ВАРНА, БЪЛГАРИЯ' : 'HEADQUARTERS: SOFIA / VARNA, BULGARIA'}</span>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold">
              {t.footer.explore}
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-concrete">
              <li>
                <Link href="/projects" className="hover:text-offwhite transition-colors flex items-center gap-1">
                  <span>{t.nav.projects}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-offwhite transition-colors flex items-center gap-1">
                  <span>{t.nav.services}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-offwhite transition-colors flex items-center gap-1">
                  <span>{t.nav.process}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-offwhite transition-colors flex items-center gap-1">
                  <span>{t.nav.about}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-offwhite transition-colors flex items-center gap-1">
                  <span>{t.nav.contact}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold">
              {t.footer.contactAndConnect}
            </h4>
            <div className="space-y-2 text-sm text-concrete">
              <p className="text-offwhite font-medium">{settings.contactAddress}</p>
              <p>
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-gold transition-colors">
                  {settings.contactEmail}
                </a>
              </p>
              <p>
                <a href={`tel:${settings.contactPhone}`} className="hover:text-gold transition-colors">
                  {settings.contactPhone}
                </a>
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex flex-wrap gap-4 font-mono text-xs text-concrete">
              {settings.instagramUrl && (
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  INSTAGRAM
                </a>
              )}
              {settings.linkedinUrl && (
                <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  LINKEDIN
                </a>
              )}
              {settings.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  FACEBOOK
                </a>
              )}
              {settings.youtubeUrl && (
                <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  YOUTUBE
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-concrete">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <span>© 2026 {t.brand.name}. {t.footer.rights}</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <a
              href="https://www.gkdev.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-concrete hover:text-gold transition-colors inline-flex items-center gap-1 group font-medium"
            >
              <span>Developed by</span>
              <span className="font-bold text-offwhite group-hover:text-gold transition-colors">GKDEV</span>
              <ArrowUpRight className="w-3 h-3 text-gold opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-offwhite transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-offwhite transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/cookie-policy" className="hover:text-offwhite transition-colors">
              {t.footer.cookies}
            </Link>
            <Link href="/admin/login" className="text-concrete/40 hover:text-gold transition-colors flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>{t.footer.cmsPortal}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
