import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_TIMELINE, INITIAL_TEAM, INITIAL_CTA_CONTENT } from '@/lib/initial-data';
import { CTASection } from '@/components/sections/CTASection';
import { Compass, ShieldCheck, HardHat, Award, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Sigma Construction | Precision Engineering & Heritage',
  description: 'Built on precision. Driven by progress. Learn about Sigma Construction’s engineering philosophy, leadership team, and landmark project history.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const [timeline, team] = await Promise.all([
    getContentSection('timeline', INITIAL_TIMELINE),
    getContentSection('team', INITIAL_TEAM),
  ]);

  return (
    <div className="pt-24 bg-obsidian text-offwhite min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 border-b border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gold/30 font-mono text-xs text-gold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            HERITAGE & PHILOSOPHY
          </div>
          <h1 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tight text-offwhite">
            BUILT ON PRECISION. <br />
            <span className="text-gold">DRIVEN BY PROGRESS.</span>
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
                <span>HEADQUARTERS & STRUCTURAL ENGINEERING LAB / SOFIA</span>
              </div>
            </div>
          </div>

          {/* Right Narrative & Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-gold block">
                THE SIGMA MANIFESTO
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-offwhite">
                WE REFUSE THE STATUS QUO OF TRADITIONAL CONTRACTING.
              </h2>
            </div>

            <p className="font-sans text-base sm:text-lg text-concrete leading-relaxed font-light">
              Sigma Construction was founded on a singular premise: that the divide between visionary architecture and construction reality could be bridged through uncompromising engineering discipline and digital integration.
            </p>

            <p className="font-sans text-base sm:text-lg text-concrete leading-relaxed font-light">
              Where traditional contractors see unforeseen obstacles, we apply finite element calculus, 4D BIM simulations, and deep geotechnical science. We take total accountability for the lifecycle of every square meter we build.
            </p>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-xs text-gold font-bold">01 / UNYIELDING RIGOR</span>
                <p className="font-sans text-xs text-concrete">Sub-millimeter tolerances on all cast structural concrete and steel nodes.</p>
              </div>
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-xs text-gold font-bold">02 / COMPLETE TRANSPARENCY</span>
                <p className="font-sans text-xs text-concrete">Real-time client portal with daily drone scans and itemized procurement audits.</p>
              </div>
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-xs text-gold font-bold">03 / DIGITAL-FIRST</span>
                <p className="font-sans text-xs text-concrete">Every building is constructed twice: first in the virtual BIM model, then on site.</p>
              </div>
              <div className="p-4 bg-charcoal/50 border border-white/5 space-y-1">
                <span className="font-mono text-xs text-gold font-bold">04 / GENERATIONAL QUALITY</span>
                <p className="font-sans text-xs text-concrete">Engineered to withstand climatic extremes and stand for over 100 years.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline Section (2010 - 2026) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24 border-b border-white/10">
        <div className="space-y-3 pb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-gold block">
            CHRONICLE OF EXCELLENCE
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            FIFTEEN YEARS OF STRUCTURAL INNOVATION
          </h2>
        </div>

        <div className="relative border-l border-gold/30 ml-4 sm:ml-8 space-y-12 pl-8 sm:pl-12">
          {timeline.map((item, idx) => (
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
            EXECUTIVE DIRECTORS
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tight text-offwhite">
            LEADERSHIP & STRUCTURAL MASTERS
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
