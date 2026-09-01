'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Lock, Mail, Key, ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { language } = useLanguage();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email, password);
      router.push('/admin');
    } catch (err: any) {
      setError(
        language === 'bg'
          ? 'Невалидни администраторски данни за достъп.'
          : (err.message || 'Invalid administrator credentials')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-grid-architectural opacity-25 pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-9 h-9 bg-charcoal border border-gold/40 flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="font-mono text-sm font-bold text-gold">Σ</span>
            </div>
            <span className="font-sans text-xl font-black tracking-widest text-offwhite uppercase">
              {language === 'bg' ? 'СИГМА СТРОИТЕЛСТВО' : 'SIGMA CONSTRUCTION'}
            </span>
          </Link>
          <div className="flex items-center justify-center gap-2 font-mono text-xs text-gold uppercase tracking-widest">
            <Lock className="w-3.5 h-3.5" />
            <span>{language === 'bg' ? 'АДМИНИСТРАТИВЕН CMS ПОРТАЛ' : 'EXECUTIVE CMS PORTAL'}</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-charcoal/90 border border-white/10 p-8 shadow-2xl space-y-6 backdrop-blur-xl">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
              {language === 'bg' ? 'АВТЕНТИКАЦИЯ НА АДМИНИСТРАТОР' : 'ADMINISTRATOR AUTHENTICATION'}
            </h2>
            <p className="font-sans text-xs text-concrete mt-1">
              {language === 'bg'
                ? 'Само за упълномощени лица. Публичната регистрация е перманентно деактивирана.'
                : 'Authorized personnel only. Public registration is permanently disabled.'}
            </p>
          </div>

          {error && (
            <div className="p-3 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1.5">
                {language === 'bg' ? 'АДМИНИСТРАТОРСКИ ИМЕЙЛ' : 'ADMIN EMAIL'}
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@sigmaconstruction.com"
                  required
                  className="w-full bg-obsidian border border-white/10 p-3 pl-10 font-sans text-sm text-offwhite placeholder:text-concrete/40 focus:border-gold focus:outline-none transition-colors"
                />
                <Mail className="w-4 h-4 text-concrete absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5 font-mono text-[11px]">
                <label className="uppercase tracking-wider text-concrete">
                  {language === 'bg' ? 'ПАРОЛА' : 'PASSWORD'}
                </label>
                <Link
                  href="/admin/forgot-password"
                  className="text-gold hover:underline"
                >
                  {language === 'bg' ? 'Забравена парола?' : 'Forgot password?'}
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-obsidian border border-white/10 p-3 pl-10 font-sans text-sm text-offwhite placeholder:text-concrete/40 focus:border-gold focus:outline-none transition-colors"
                />
                <Key className="w-4 h-4 text-concrete absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gold hover:bg-gold-light disabled:opacity-50 text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <span>
                {isSubmitting
                  ? (language === 'bg' ? 'ПРОВЕРКА НА ДАННИТЕ...' : 'VERIFYING CREDENTIALS...')
                  : (language === 'bg' ? 'ВХОД В CMS ПАНЕЛА' : 'SIGN IN TO CMS')}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Security badge */}
        <div className="text-center font-mono text-[11px] text-concrete flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-gold" />
          <span>FIREBASE ENTERPRISE AUTHENTICATION</span>
        </div>
      </div>
    </div>
  );
}
