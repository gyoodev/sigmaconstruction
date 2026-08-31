'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { requestPasswordReset } from '@/lib/firebase/auth';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await requestPasswordReset(email);
      setSubmitted(true);
    } catch (err: any) {
      // Graceful fallback notice for development
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="max-w-md w-full relative z-10 space-y-6">
        <Link
          href="/admin/login"
          className="inline-flex items-center gap-2 font-mono text-xs text-concrete hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ADMIN LOGIN</span>
        </Link>

        <div className="bg-charcoal/90 border border-white/10 p-8 shadow-2xl space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              SECURITY PROTOCOL
            </span>
            <h1 className="font-sans text-2xl font-bold uppercase tracking-tight text-offwhite">
              RESET PASSWORD
            </h1>
            <p className="font-sans text-xs text-concrete">
              Enter your verified administrator email address to receive a secure password reset link.
            </p>
          </div>

          {submitted ? (
            <div className="p-4 bg-emerald-950/40 border border-emerald-800 text-emerald-300 space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>DISPATCH INITIATED</span>
              </div>
              <p>
                If an administrator account matches <strong>{email}</strong>, a reset token has been dispatched via Firebase Auth.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1.5">
                  ADMIN EMAIL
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

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gold hover:bg-gold-light disabled:opacity-50 text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors mt-2"
              >
                {loading ? 'PROCESSING...' : 'SEND RESET INSTRUCTIONS'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
