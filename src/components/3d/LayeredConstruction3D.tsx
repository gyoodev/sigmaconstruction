'use client';

import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { ConstructionDiorama3D } from './ConstructionDiorama3D';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

export function LayeredConstruction3D() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const isLight = theme === 'light';

  const [explosion, setExplosion] = useState(0.45);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  const layersInfo = useMemo(
    () => [
      { id: 0, bg: '01 ГЕОТЕХНИКА & ОСТРОВ', en: '01 GEOTECHNICAL ISLAND', spec: 'Earth Stratum & Concrete Foundation Mat' },
      { id: 1, bg: '02 ПЛОЩАДКА & ТЕЖКА ТЕХНИКА', en: '02 SITE SETUP & EQUIPMENT', spec: 'Excavator, Cabin, Blueprints Desk, Mixer' },
      { id: 2, bg: '03 ПАРТЕР, КОЛОНИ & СТЪЛБИ', en: '03 GROUND FLOOR & STAIRS', spec: 'Concrete Columns, Infill Masonry, Staircase' },
      { id: 3, bg: '04 ЕТАЖНА ПЛОЧА & СКЕЛЕ', en: '04 1ST FLOOR & SCAFFOLDING', spec: 'Concrete Slab, Timber Formwork & Scaffolding' },
      { id: 4, bg: '05 ПОКРИВЕН ДЕК & АРМИРОВКА', en: '05 TOP DECK & REBAR CAGES', spec: 'Roof Slab, Formwork Boards, Vertical Rebar' },
      { id: 5, bg: '06 КУЛОКРАН & ТОВАР', en: '06 TOWER CRANE & PAYLOAD', spec: 'Lattice Crane, Rotating Jib & Hoisted Load' },
      { id: 6, bg: '07 ЕКИП, ТЕЛЕМЕТРИЯ & ОБЛАЦИ', en: '07 WORKERS & ATMOSPHERE', spec: 'Field Engineers, Safety Crew & Cloud Layer' },
    ],
    []
  );

  return (
    <div className="relative w-full h-[620px] bg-charcoal/40 border border-white/10 overflow-hidden select-none flex flex-col justify-between">
      {/* Top 3D Control Header */}
      <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-obsidian/70 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-offwhite">
              {language === 'bg' ? 'ИНТЕРАКТИВНА СТРАТИГРАФИЯ НА СТРОЕЖА' : 'INTERACTIVE CONSTRUCTION STRATIGRAPHY'}
            </h3>
            <p className="font-mono text-[10px] text-concrete">
              {language === 'bg' ? 'РАЗГЛОБЯВАНЕ И ДИАГНОСТИКА ПО СЛОЕВЕ (4D BIM)' : 'LAYERED DISSECTION & DIAGNOSTICS (4D BIM)'}
            </p>
          </div>
        </div>

        {/* View Mode Switches */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 border transition-all ${
              autoRotate
                ? 'bg-charcoal text-gold border-gold/40'
                : 'bg-charcoal text-concrete border-white/10'
            }`}
          >
            {autoRotate ? (language === 'bg' ? 'ВЪРТЕНЕ: ВКЛ' : 'ROTATE: ON') : (language === 'bg' ? 'ПАУЗА' : 'PAUSED')}
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Canvas */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Canvas gl={{ antialias: true, alpha: true }}>
          <PerspectiveCamera makeDefault position={[7.5, 5.0, 8.5]} fov={36} />

          <ConstructionDiorama3D
            explosionFactor={explosion}
            activeLayer={activeLayer}
            autoRotate={autoRotate}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2 + 0.05}
            minPolarAngle={Math.PI / 8}
            rotateSpeed={0.6}
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Bottom Floating Control Bar */}
      <div className="relative z-10 p-4 sm:p-6 bg-obsidian/85 backdrop-blur-md border-t border-white/10 space-y-4">
        {/* Explosion Range Slider */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3 text-concrete">
            <span className="uppercase text-gold font-bold">
              {language === 'bg' ? 'РАЗГЛОБЯВАНЕ (EXPLOSION):' : 'EXPLOSION RATIO:'}
            </span>
            <span>{Math.round(explosion * 100)}%</span>
          </div>

          <div className="flex-1 max-w-md flex items-center gap-3">
            <span className="text-[10px] text-concrete">{language === 'bg' ? 'СГЛОБЕН' : 'COMPACT'}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={explosion}
              onChange={(e) => setExplosion(parseFloat(e.target.value))}
              className="w-full accent-gold cursor-pointer"
            />
            <span className="text-[10px] text-concrete">{language === 'bg' ? 'РАЗПЪНАТ' : 'EXPLODED'}</span>
          </div>
        </div>

        {/* Layer Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveLayer(null)}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase border transition-all ${
              activeLayer === null
                ? 'bg-gold text-obsidian font-bold border-gold shadow-sm'
                : 'bg-charcoal text-concrete border-white/10 hover:border-white/30'
            }`}
          >
            {language === 'bg' ? 'ВСИЧКИ СЛОЕВЕ' : 'ALL LAYERS'}
          </button>

          {layersInfo.map((l) => {
            const isSelected = activeLayer === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveLayer(isSelected ? null : l.id)}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase border transition-all ${
                  isSelected
                    ? 'bg-gold text-obsidian font-bold border-gold shadow-sm'
                    : 'bg-charcoal text-concrete border-white/10 hover:border-white/30 hover:text-offwhite'
                }`}
                title={l.spec}
              >
                {language === 'bg' ? l.bg : l.en}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
