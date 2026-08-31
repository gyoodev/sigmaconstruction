'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`p-2 bg-charcoal hover:bg-white/10 text-offwhite border border-white/10 transition-colors flex items-center justify-center ${className}`}
      title={theme === 'dark' ? 'Превключи на светла тема / Switch to Light Mode' : 'Превключи на тъмна тема / Switch to Dark Mode'}
      aria-label="Toggle theme mode"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-gold hover:rotate-45 transition-transform" />
      ) : (
        <Moon className="w-4 h-4 text-gold hover:-rotate-12 transition-transform" />
      )}
    </button>
  );
}
