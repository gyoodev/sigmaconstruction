'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Settings, X, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function CookieConsent() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);
  const [marketingCookies, setMarketingCookies] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('sigma_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      'sigma_cookie_consent',
      JSON.stringify({ necessary: true, analytics: true, marketing: true })
    );
    setIsOpen(false);
  };

  const handleRejectOptional = () => {
    localStorage.setItem(
      'sigma_cookie_consent',
      JSON.stringify({ necessary: true, analytics: false, marketing: false })
    );
    setIsOpen(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem(
      'sigma_cookie_consent',
      JSON.stringify({
        necessary: true,
        analytics: analyticsCookies,
        marketing: marketingCookies,
      })
    );
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-lg z-50 bg-charcoal/95 border border-white/10 backdrop-blur-xl p-6 shadow-2xl space-y-4"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span className="font-mono text-xs text-gold uppercase tracking-widest">
                {t.cookies.title}
              </span>
            </div>
            <button
              onClick={handleRejectOptional}
              className="text-concrete hover:text-offwhite transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="font-sans text-xs text-concrete leading-relaxed">
            {t.cookies.text}{' '}
            <Link href="/cookie-policy" className="text-gold underline hover:text-offwhite">
              {t.footer.cookies}
            </Link>.
          </p>

          {showPreferences && (
            <div className="space-y-2.5 py-3 border-t border-b border-white/10 font-mono text-xs">
              <div className="flex items-center justify-between text-concrete">
                <span>{t.cookies.necessary}</span>
                <span className="text-[10px] text-gold">{t.cookies.required}</span>
              </div>
              <div className="flex items-center justify-between text-concrete">
                <label htmlFor="analytics-toggle" className="cursor-pointer">
                  {t.cookies.analytics}
                </label>
                <input
                  id="analytics-toggle"
                  type="checkbox"
                  checked={analyticsCookies}
                  onChange={(e) => setAnalyticsCookies(e.target.checked)}
                  className="accent-gold cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between text-concrete">
                <label htmlFor="marketing-toggle" className="cursor-pointer">
                  {t.cookies.marketing}
                </label>
                <input
                  id="marketing-toggle"
                  type="checkbox"
                  checked={marketingCookies}
                  onChange={(e) => setMarketingCookies(e.target.checked)}
                  className="accent-gold cursor-pointer"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-xs">
            <button
              onClick={() => setShowPreferences(!showPreferences)}
              className="text-concrete hover:text-offwhite underline text-[11px]"
            >
              {showPreferences ? t.cookies.rejectOptional : 'Настройки / Preferences'}
            </button>

            <div className="flex items-center gap-2">
              {showPreferences ? (
                <button
                  onClick={handleSavePreferences}
                  className="px-4 py-2 bg-charcoal border border-white/10 hover:bg-white/10 text-offwhite uppercase tracking-wider"
                >
                  {t.cookies.save}
                </button>
              ) : (
                <button
                  onClick={handleRejectOptional}
                  className="px-3 py-2 bg-charcoal border border-white/10 hover:bg-white/10 text-concrete hover:text-offwhite uppercase text-[10px]"
                >
                  {t.cookies.rejectOptional}
                </button>
              )}

              <button
                onClick={handleAcceptAll}
                className="px-4 py-2 bg-gold hover:bg-gold-light text-obsidian font-bold uppercase tracking-wider transition-colors"
              >
                {t.cookies.acceptAll}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
