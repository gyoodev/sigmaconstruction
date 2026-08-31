'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();

  const titleText = theme === 'dark'
    ? (language === 'bg' ? 'Превключи на светла тема' : 'Switch to Light Mode')
    : (language === 'bg' ? 'Превключи на тъмна тема' : 'Switch to Dark Mode');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`p-2 bg-charcoal hover:bg-white/10 text-offwhite border border-white/10 transition-all duration-300 flex items-center justify-center group ${className}`}
      title={titleText}
      aria-label="Toggle theme mode"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-gold group-hover:rotate-45 group-hover:scale-110 transition-transform duration-300" />
      ) : (
        <Moon className="w-4 h-4 text-gold group-hover:-rotate-12 group-hover:scale-110 transition-transform duration-300" />
      )}
    </button>
  );
}
