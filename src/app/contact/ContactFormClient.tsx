'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import confetti from 'canvas-confetti';
import {
  contactFormSchema,
  ContactFormData,
  PROJECT_TYPES,
  BUDGET_RANGES,
} from '@/lib/schemas/contact.schema';
import {
  Send,
  CheckCircle2,
  Lock,
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  Phone,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const PROJECT_TYPE_LABELS: Record<string, { bg: string; en: string }> = {
  RoadConstruction: { bg: 'Пътно строителство', en: 'Road Construction' },
  Excavation: { bg: 'Изкопни дейности и земни маси', en: 'Excavation & Earthmoving' },
  Asphalting: { bg: 'Асфалтиране и настилки', en: 'Asphalting & Paving' },
  VerticalPlanning: { bg: 'Вертикална планировка', en: 'Site Grading & Leveling' },
  UndergroundInfrastructure: {
    bg: 'Изграждане на подземна инфраструктура',
    en: 'Underground Infrastructure Construction',
  },
  Commercial: { bg: 'Индустриални и търговски площи', en: 'Commercial & Industrial' },
  Other: { bg: 'Други дейности', en: 'Other' },
};

export function ContactFormClient() {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      phone: '',
      projectType: 'RoadConstruction',
      estimatedBudget: '€500K — €1M',
      message: '',
    },
  });

  const selectedType = watch('projectType');
  const selectedBudget = watch('estimatedBudget');

  const onSubmit = async (data: ContactFormData) => {
    setServerError(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const resJson = await response.json();

      if (!response.ok) {
        throw new Error(resJson.error || 'Failed to submit form');
      }

      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C8A96B', '#F3F3F0', '#777777'],
      });
    } catch (err: any) {
      setServerError(
        language === 'bg'
          ? 'Възникна грешка при изпращането. Моля, опитайте отново или се свържете директно по телефон/имейл.'
          : (err.message || 'An error occurred while submitting your message.')
      );
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left 7 Cols: Interactive Zod RFP Form */}
      <div className="lg:col-span-7 bg-charcoal/90 border border-white/10 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        {submitted ? (
          <div className="py-12 text-center space-y-6">
            <div className="w-16 h-16 bg-gold/10 border border-gold text-gold rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-gold uppercase tracking-widest block">
                {t.contact.successBadge}
              </span>
              <h3 className="font-sans text-3xl font-black uppercase tracking-tight text-offwhite">
                {t.contact.successHeading}
              </h3>
              <p className="font-sans text-sm text-concrete max-w-md mx-auto leading-relaxed">
                {t.contact.successDesc}
              </p>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                reset();
              }}
              className="px-6 py-3 bg-charcoal hover:bg-white/10 border border-white/10 font-mono text-xs uppercase tracking-wider text-offwhite transition-colors"
            >
              {t.contact.submitAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {serverError && (
              <div className="p-4 bg-rose-950/40 border border-rose-800 text-rose-300 text-xs font-mono">
                {serverError}
              </div>
            )}

            {/* 1. Project Type Selector */}
            <div className="space-y-3">
              <label className="block font-mono text-xs uppercase tracking-widest text-gold">
                {t.contact.typologyLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PROJECT_TYPES.map((type) => {
                  const label = PROJECT_TYPE_LABELS[type]?.[language] || type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setValue('projectType', type, { shouldValidate: true })}
                      className={`p-3 text-left border font-mono text-xs uppercase transition-all duration-200 ${
                        selectedType === type
                          ? 'bg-gold text-obsidian border-gold font-bold shadow-md'
                          : 'bg-obsidian text-concrete border-white/10 hover:border-white/30'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {errors.projectType && (
                <p className="text-xs text-rose-400 font-mono">{errors.projectType.message}</p>
              )}
            </div>

            {/* 2. Stakeholder Contact Inputs */}
            <div className="space-y-4">
              <label className="block font-mono text-xs uppercase tracking-widest text-gold border-b border-white/10 pb-2">
                {t.contact.contactDetailsLabel}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                    {t.contact.fullName}
                  </label>
                  <input
                    {...register('name')}
                    placeholder={language === 'bg' ? 'Арх. Иван Иванов' : 'Arch. John Doe'}
                    className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                    {t.contact.company}
                  </label>
                  <input
                    {...register('company')}
                    placeholder={language === 'bg' ? 'Инвестмънт Груп АД' : 'Apex Developments Ltd'}
                    className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                    {t.contact.email}
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="ivanov@domain.com"
                    className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-concrete mb-1">
                    {t.contact.phone}
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder="+359 888 123 456"
                    className="w-full bg-obsidian border border-white/10 p-3 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* 3. Budget Bracket */}
            <div className="space-y-3">
              <label className="block font-mono text-xs uppercase tracking-widest text-gold">
                {t.contact.budgetLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BUDGET_RANGES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setValue('estimatedBudget', b)}
                    className={`p-2.5 text-center border font-mono text-xs transition-all ${
                      selectedBudget === b
                        ? 'bg-gold text-obsidian border-gold font-bold'
                        : 'bg-obsidian text-concrete border-white/10 hover:border-white/30'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Message Scope Narrative */}
            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase tracking-widest text-gold">
                {t.contact.scopeLabel}
              </label>
              <textarea
                {...register('message')}
                rows={4}
                placeholder={t.contact.scopePlaceholder}
                className="w-full bg-obsidian border border-white/10 p-4 font-sans text-sm text-offwhite focus:border-gold focus:outline-none transition-colors leading-relaxed"
              />
              {errors.message && (
                <p className="text-xs text-rose-400 font-mono mt-1">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-concrete font-mono text-[11px]">
                <Lock className="w-3.5 h-3.5 text-gold" />
                <span>{t.contact.encrypted}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 bg-gold hover:bg-gold-light text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {isSubmitting ? t.contact.submittingBtn : t.contact.submitBtn}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Right 5 Cols: Direct Executive Contact Card */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-8 bg-charcoal border border-white/10 space-y-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-gold border-b border-white/10 pb-3">
            {t.contact.executiveContact}
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-obsidian border border-white/10 text-gold">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-concrete uppercase block">
                  {t.contact.headquarters}
                </span>
                <p className="font-sans text-sm text-offwhite font-medium">
                  бул. Цар Освободител 84, София 1000 / ул. Приморска 12, Варна 9000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-obsidian border border-white/10 text-gold">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-concrete uppercase block">
                  {t.contact.directInquiries}
                </span>
                <a
                  href="mailto:office@sigmaconstruction.com"
                  className="font-mono text-sm text-gold hover:underline"
                >
                  office@sigmaconstruction.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-obsidian border border-white/10 text-gold">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-concrete uppercase block">
                  {t.contact.telephone}
                </span>
                <a
                  href="tel:+35929876543"
                  className="font-mono text-sm text-offwhite hover:underline"
                >
                  +359 2 987 6543 / +359 88 888 8888
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="p-8 bg-charcoal border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase">
            <Clock className="w-4 h-4" />
            <span>{t.contact.operationalHours}</span>
          </div>
          <p className="font-sans text-xs text-concrete leading-relaxed whitespace-pre-line">
            {t.contact.hoursDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
