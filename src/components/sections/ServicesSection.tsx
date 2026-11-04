'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Route,
  Shovel,
  Tractor,
  Truck,
  Building2,
  House,
  Building,
  Factory,
  Hammer,
  DraftingCompass,
  ArrowRight,
  ShieldCheck,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Service } from '@/lib/types/service';
import { useLanguage } from '@/context/LanguageContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  Route: <Route className="w-5 h-5" />,
  Shovel: <Shovel className="w-5 h-5" />,
  Tractor: <Tractor className="w-5 h-5" />,
  Truck: <Truck className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Hammer: <Hammer className="w-5 h-5" />,
  DraftingCompass: <DraftingCompass className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  House: <House className="w-5 h-5" />,
  Building: <Building className="w-5 h-5" />,
  Factory: <Factory className="w-5 h-5" />,
};

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const { t, language } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0]?.id || 's1');

  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <section className="relative w-full py-24 sm:py-32 bg-obsidian text-offwhite border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="font-mono text-xs text-gold uppercase tracking-widest block">
              {t.services.badge}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-offwhite">
              {t.services.heading}
            </h2>
          </div>
          <Link
            href="/services"
            className="font-mono text-xs uppercase tracking-widest text-gold hover:text-offwhite transition-colors flex items-center gap-2"
          >
            <span>{t.services.exploreAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Master-Detail Accordion Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Vertical Services List */}
          <div className="lg:col-span-6 divide-y divide-white/10">
            {services.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left py-6 transition-all duration-300 flex items-start justify-between group ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                  }`}
                >
                  <div className="space-y-2 max-w-md">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-gold">{service.number}</span>
                      <span className="text-gold">
                        {ICON_MAP[service.icon] || <Building2 className="w-4 h-4" />}
                      </span>
                      <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-offwhite group-hover:text-gold transition-colors">
                        {service.name}
                      </h3>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-concrete leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-2 pl-4">
                    <div
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                        isActive
                          ? 'border-gold bg-gold text-obsidian'
                          : 'border-white/10 text-concrete group-hover:border-white/30'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Service Visual Preview & Features */}
          <div className="lg:col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              {activeService && (
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl bg-charcoal/60 border border-white/10 overflow-hidden shadow-2xl space-y-6 p-6 sm:p-8"
                >
                  {/* Service Image Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/5">
                    <Image
                      src={activeService.image}
                      alt={activeService.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 font-mono text-xs bg-obsidian/80 backdrop-blur-md px-3 py-1 rounded-full text-gold border border-white/10">
                      {activeService.number} / {activeService.name}
                    </div>
                  </div>

                  {/* Capabilities checklist */}
                  <div className="space-y-4 pt-2">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-gold flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{t.services.specsDeliverables}</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeService.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 font-mono text-xs text-concrete bg-obsidian/60 p-3 rounded-lg border border-white/5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                          <span className="text-offwhite">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Capabilities Banner */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-12">
          <div className="p-6 rounded-2xl bg-charcoal/50 border border-white/10 space-y-3">
            <ShieldCheck className="w-6 h-6 text-gold" />
            <h4 className="font-sans text-base font-bold uppercase text-offwhite">
              {t.services.zeroDefectTitle}
            </h4>
            <p className="font-sans text-xs text-concrete leading-relaxed font-light">
              {t.services.zeroDefectDesc}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-charcoal/50 border border-white/10 space-y-3">
            <Award className="w-6 h-6 text-gold" />
            <h4 className="font-sans text-base font-bold uppercase text-offwhite">
              {t.services.directCraftTitle}
            </h4>
            <p className="font-sans text-xs text-concrete leading-relaxed font-light">
              {t.services.directCraftDesc}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-charcoal/50 border border-white/10 space-y-3">
            <Sparkles className="w-6 h-6 text-gold" />
            <h4 className="font-sans text-base font-bold uppercase text-offwhite">
              {t.services.warrantyTitle}
            </h4>
            <p className="font-sans text-xs text-concrete leading-relaxed font-light">
              {t.services.warrantyDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
