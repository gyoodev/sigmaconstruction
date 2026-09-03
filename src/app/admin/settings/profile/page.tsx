'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { User, ShieldCheck, Lock, Save, Key, CheckCircle, RefreshCw } from 'lucide-react';

export default function AdminProfilePage() {
  const { adminProfile, user, updateProfile } = useAuth();
  const { language } = useLanguage();

  const [displayName, setDisplayName] = useState(
    adminProfile?.displayName || user?.displayName || 'Master Administrator'
  );
  const [email, setEmail] = useState(
    adminProfile?.email || user?.email || 'admin@sigmaconstruction.com'
  );
  const [password, setPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (adminProfile?.displayName) {
      setDisplayName(adminProfile.displayName);
    }
    if (adminProfile?.email || user?.email) {
      setEmail(adminProfile?.email || user?.email || 'admin@sigmaconstruction.com');
    }
  }, [adminProfile, user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      alert(language === 'bg' ? 'Моля, въведете валидно име.' : 'Please enter a valid display name.');
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile(displayName.trim(), undefined, password ? password.trim() : undefined);
      setPassword('');
      setToast(
        language === 'bg'
          ? 'Профилът е обновен успешно в Firestore и Firebase Auth!'
          : 'Admin profile updated successfully in Firestore & Firebase Auth!'
      );
      setTimeout(() => setToast(null), 4000);
    } catch (err: any) {
      alert(err.message || 'Failed to update admin profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 pb-20 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gold text-obsidian px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-2xl flex items-center gap-2 border border-black/20">
          <CheckCircle className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-sans text-2xl sm:text-3xl font-black uppercase tracking-tight text-offwhite">
            {language === 'bg' ? 'АДМИНИСТРАТОРСКИ ПРОФИЛ' : 'ADMINISTRATOR PROFILE'}
          </h1>
          <p className="font-mono text-xs text-concrete mt-1">
            {language === 'bg'
              ? 'Управлявайте вашето екранно име, идентификация и сигурност в реално време.'
              : 'Manage your executive credentials, display name, and security status in real time.'}
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-950/40 border border-emerald-800/40 font-mono text-xs text-emerald-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>{language === 'bg' ? 'СИНХРОНИЗИРАН С FIRESTORE' : 'FIRESTORE SYNC ACTIVE'}</span>
        </div>
      </div>

      <div className="bg-charcoal/90 border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
        {/* Role Banner */}
        <div className="p-4 bg-obsidian border border-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-mono text-sm font-bold flex-shrink-0">
              {(displayName.charAt(0) || 'A').toUpperCase()}
            </div>
            <div>
              <span className="font-sans text-sm font-bold text-offwhite uppercase block">
                {language === 'bg' ? 'СИСТЕМНА РОЛЯ: АДМИНИСТРАТОР' : 'SYSTEM ROLE: MASTER ADMINISTRATOR'}
              </span>
              <span className="font-mono text-[10px] text-concrete block">
                {language === 'bg'
                  ? 'ПЪЛНИ ПРАВА ЗА CMS УПРАВЛЕНИЕ • ДЕЙСТВИЯТА СЕ ЗАПИСВАТ В ОДИТНИЯ ЖУРНАЛ'
                  : 'FULL CMS PRIVILEGES • ALL ACTIONS ARE RECORDED IN AUDIT LEDGER'}
              </span>
            </div>
          </div>
          <span className="font-mono text-[10px] text-gold uppercase px-2.5 py-1 border border-gold/30 bg-gold/10 self-start sm:self-auto font-bold">
            {language === 'bg' ? 'АКТИВЕН АДМИН' : 'ACTIVE ADMIN'}
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-2 font-bold">
              {language === 'bg' ? 'ПОКАЗВАНО ИМЕ (DISPLAY NAME)' : 'DISPLAY NAME / USERNAME'}
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={language === 'bg' ? 'Въведете вашето име или псевдоним...' : 'Enter your name or username...'}
              required
              className="w-full bg-obsidian border border-white/10 p-3.5 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
            />
            <p className="font-mono text-[10px] text-concrete/70 mt-1.5">
              {language === 'bg'
                ? 'Това име ще се показва веднага в горната навигационна лента и при всички ваши действия в одитния журнал.'
                : 'This name will immediately be displayed on the top navbar and recorded alongside all your actions in the audit activity log.'}
            </p>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-2 font-bold">
              {language === 'bg' ? 'АВТЕНТИКИРАН ИМЕЙЛ (НЕ СЕ ПРОМЕНЯ)' : 'AUTHENTICATED ADMIN EMAIL'}
            </label>
            <input
              value={email}
              disabled
              className="w-full bg-obsidian/50 border border-white/5 p-3.5 font-mono text-xs text-concrete/80 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-2 font-bold">
              {language === 'bg' ? 'ПРОМЯНА НА ПАРОЛА (ПО ИЗБОР)' : 'UPDATE PASSWORD (OPTIONAL)'}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                language === 'bg'
                  ? 'Оставете празно, за да запазите текущата парола'
                  : 'Leave blank to retain current password'
              }
              className="w-full bg-obsidian border border-white/10 p-3.5 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
            />
            <p className="font-mono text-[10px] text-concrete/70 mt-1.5">
              {language === 'bg'
                ? 'Минимум 6 символа. Ако попълните полето, паролата за вход в CMS ще бъде обновена.'
                : 'Minimum 6 characters. If filled, your CMS login password will be updated.'}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="submit"
              disabled={isSaving}
              className="px-8 py-3.5 bg-gold hover:bg-gold-light disabled:opacity-50 text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-gold/10"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{language === 'bg' ? 'ЗАПАЗВАНЕ В FIRESTORE...' : 'SAVING TO FIRESTORE...'}</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{language === 'bg' ? 'ЗАПАЗИ ПРОМЕНИТЕ' : 'SAVE PROFILE CHANGES'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
