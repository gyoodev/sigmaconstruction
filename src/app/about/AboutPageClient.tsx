'use client';

import React from 'react';
import Image from 'next/image';
import { TimelineEvent, TeamMember } from '@/lib/types/content';
import { CTASection } from '@/components/sections/CTASection';
import { INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { Compass, ShieldCheck, HardHat, Award, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface AboutPageClientProps {
  timeline: TimelineEvent[];
  team: TeamMember[];
}

export function AboutPageClient({ timeline, team }: AboutPageClientProps) {
  const { t, language } = useLanguage();

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            {t.about.badge}
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            {t.about.title} <br />
            <span className="text-gold">{t.about.titleHighlight}</span>
          </h1>
        </div>
      </div>

      {/* Editorial Story Section: Left Image, Right Story */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Large Architectural Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full bg-charcoal border border-white/10 overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?q=80&w=2070&auto=format&fit=crop"
                alt="Sigma Construction Engineering Leadership"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-obsidian/90 backdrop-blur-md border border-white/10 font-mono text-xs text-gold">
                <span>{t.about.labBadge}</span>
              </div>
            </div>
          </div>

          {/* Right Narrative & Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-gold block">
                {language === 'bg' ? 'МАНИФЕСТЪТ НА СИГМА' : 'THE SIGMA MANIFESTO'}
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-offwhite">
                {t.about.visionTitle}
              </h2>
            </div>

            <p className="font-sans text-base sm:text-lg text-concrete leading-relaxed font-light">
              {t.about.visionP1}
            </p>

            <p className="font-sans text-base sm:text-lg text-concrete leading-relaxed font-light">
              {t.about.visionP2}
            </p>

            {/* Core Values / Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-[10px] text-gold uppercase block">{language === 'bg' ? 'БЕЗОПАСНОСТ' : 'SAFETY'}</span>
                <p className="font-sans text-xs text-offwhite font-bold">{t.about.metrics.zeroLostTime}</p>
              </div>
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-[10px] text-gold uppercase block">{language === 'bg' ? 'ПРЕЦИЗНОСТ' : 'TOLERANCE'}</span>
                <p className="font-sans text-xs text-offwhite font-bold">{t.about.metrics.tolerance}</p>
              </div>
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-[10px] text-gold uppercase block">{language === 'bg' ? 'СТАНДАРТИ' : 'STANDARDS'}</span>
                <p className="font-sans text-xs text-offwhite font-bold">{t.about.metrics.isoCertified}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="space-y-3 pb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-gold block">
            {t.about.timelineBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            {t.about.timelineTitle}
          </h2>
        </div>

        <div className="relative border-l border-gold/30 ml-4 sm:ml-8 space-y-12 pl-8 sm:pl-12">
          {timeline.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-5 h-5 rounded-full bg-obsidian border-2 border-gold flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gold" />
              </div>

              <div className="space-y-2 p-6 bg-charcoal/50 border border-white/5 hover:border-gold/30 transition-colors">
                <span className="font-mono text-xl sm:text-2xl font-black text-gold block">
                  {item.year}
                </span>
                <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
                  {item.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-concrete leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Leadership Team */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="space-y-3 pb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-gold block">
            {t.about.teamBadge}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            {t.about.teamTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="bg-charcoal/60 border border-white/10 overflow-hidden group">
              <div className="relative aspect-[4/5] w-full bg-charcoal">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-70" />
              </div>

              <div className="p-6 space-y-2">
                <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                  {member.department}
                </span>
                <h3 className="font-sans text-xl font-bold uppercase tracking-tight text-offwhite">
                  {member.name}
                </h3>
                <p className="font-mono text-xs text-concrete block">
                  {member.role}
                </p>
                <p className="font-sans text-xs text-concrete pt-2 leading-relaxed border-t border-white/5">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection content={INITIAL_CTA_CONTENT} />
    </div>
  );
}
