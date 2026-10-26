'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from '@/components/layout/LanguageToggle';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { settings } = useSiteSettings();
  const { t, language } = useLanguage();

  const NAV_LINKS = [
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.process, href: '/#process' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.contact, href: '/contact' },
  ];

  // Scroll listener for sticky glass background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Don't render public navbar on admin pages
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'py-3.5 bg-obsidian/90 backdrop-blur-md border-b border-white/10 shadow-2xl'
            : 'py-5 bg-gradient-to-b from-obsidian/90 via-obsidian/30 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="w-8 h-8 bg-charcoal border border-gold/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-gold">
              <span className="font-mono text-xs font-bold text-gold">Σ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-sm font-bold tracking-widest text-offwhite uppercase group-hover:text-gold transition-colors">
                {language === 'bg' ? 'СИГМА' : 'SIGMA'}
              </span>
              <span className="font-mono text-[9px] tracking-mega text-concrete uppercase">
                {language === 'bg' ? 'ПЪТНО СТРОИТЕЛСТВО' : 'ROAD & PAVING'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 font-mono text-xs uppercase tracking-wider text-concrete">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-300 hover:text-offwhite ${
                    isActive ? 'text-gold font-medium' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Toggles & CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            {/* Language Switcher (BG | EN) */}
            <LanguageToggle />

            {/* Theme Toggle (Dark / Light) */}
            <ThemeToggle />

            {/* CTA Button */}
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 bg-charcoal hover:bg-gold hover:text-obsidian text-offwhite font-mono text-xs uppercase tracking-wider border border-white/10 hover:border-gold transition-all duration-300 group"
            >
              <span>{t.nav.startProject}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-offwhite hover:text-gold transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-obsidian/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-gold uppercase tracking-widest">
                  {t.nav.navigation}
                </span>
                <div className="flex items-center gap-2">
                  <LanguageToggle />
                  <ThemeToggle />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-sans text-3xl font-bold uppercase tracking-tight text-offwhite hover:text-gold transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-5 h-5 text-concrete" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile Footer Area */}
            <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 bg-gold text-obsidian font-mono text-xs font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2"
              >
                <span>{t.nav.startProject}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex justify-between items-center text-[10px] font-mono text-concrete">
                <span>{settings.contactPhone}</span>
                <span>{settings.contactEmail}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
