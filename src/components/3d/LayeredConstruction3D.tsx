'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

interface LayerProps {
  explosionFactor: number;
  activeFilter: number | null;
  isWireframe: boolean;
  isLight: boolean;
}

// 1. Substructure & Piles
function SubstructureLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 0;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = -2.2 - explosionFactor * 1.8;

  const matColor = isLight ? '#D5D5CE' : '#2A2A2A';
  const pileColor = isLight ? '#8B652A' : '#C8A96B';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Foundation Mat Slab */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.2, 0.4, 4.2]} />
        <meshStandardMaterial
          color={matColor}
          roughness={0.8}
          metalness={0.1}
          wireframe={isWireframe}
          transparent={isHidden}
          opacity={opacity}
        />
      </mesh>

      {/* Deep Bored Foundation Piles (16 piles) */}
      {[-1.6, -0.6, 0.6, 1.6].map((x) =>
        [-1.6, -0.6, 0.6, 1.6].map((z) => (
          <mesh key={`pile-${x}-${z}`} position={[x, -0.9, z]}>
            <cylinderGeometry args={[0.12, 0.12, 1.4, 12]} />
            <meshStandardMaterial
              color={pileColor}
              metalness={0.7}
              roughness={0.3}
              wireframe={isWireframe}
              transparent={isHidden}
              opacity={opacity}
            />
          </mesh>
        ))
      )}

      {/* Geotechnical Anchor Grid Lines */}
      <gridHelper args={[5, 10, isLight ? '#A27B38' : '#C8A96B', isLight ? '#CCCCCC' : '#444444']} position={[0, -1.6, 0]} />
    </group>
  );
}

// 2. Central Structural Core & Shear Walls
function StructuralCoreLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 1;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = -1.0 - explosionFactor * 1.2;

  const coreColor = isLight ? '#BDBDB5' : '#333333';
  const elevatorColor = isLight ? '#A27B38' : '#E5C07B';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Reinforced Shear Wall Core */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.5, 2.2, 1.5]} />
        <meshStandardMaterial
          color={coreColor}
          roughness={0.6}
          metalness={0.2}
          wireframe={isWireframe}
          transparent={isHidden}
          opacity={opacity}
        />
      </mesh>

      {/* Elevator Shaft Voids */}
      <mesh position={[0, 0.9, 0.4]}>
        <boxGeometry args={[0.6, 2.1, 0.5]} />
        <meshStandardMaterial
          color={elevatorColor}
          roughness={0.3}
          metalness={0.8}
          wireframe={isWireframe}
          transparent={isHidden}
          opacity={opacity * 0.8}
        />
      </mesh>
    </group>
  );
}

// 3. Structural Steel Frame & Columns
function SteelFrameLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 2;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = 0.0 - explosionFactor * 0.6;

  const steelColor = isLight ? '#8B652A' : '#C8A96B';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Perimeter Heavy Columns */}
      {[-1.6, 1.6].map((x) =>
        [-1.6, 1.6].map((z) => (
          <mesh key={`col-${x}-${z}`} position={[x, 0.9, z]}>
            <boxGeometry args={[0.2, 2.2, 0.2]} />
            <meshStandardMaterial
              color={steelColor}
              metalness={0.9}
              roughness={0.2}
              wireframe={isWireframe}
              transparent={isHidden}
              opacity={opacity}
            />
          </mesh>
        ))
      )}

      {/* Intermediate Steel Trusses */}
      {[-1.6, 0, 1.6].map((x) => (
        <mesh key={`beam-x-${x}`} position={[x, 1.9, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.1, 0.12, 3.4]} />
          <meshStandardMaterial color={steelColor} metalness={0.9} roughness={0.2} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
        </mesh>
      ))}

      {[-1.6, 0, 1.6].map((z) => (
        <mesh key={`beam-z-${z}`} position={[0, 1.9, z]} rotation={[0, 0, 0]}>
          <boxGeometry args={[3.4, 0.12, 0.1]} />
          <meshStandardMaterial color={steelColor} metalness={0.9} roughness={0.2} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
        </mesh>
      ))}
    </group>
  );
}

// 4. Post-Tensioned Concrete Floor Slabs
function SlabsLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 3;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = 0.8 + explosionFactor * 0.2;

  const slabColor = isLight ? '#E5E5DE' : '#1F1F1F';

  return (
    <group position={[0, yOffset, 0]}>
      {[0, 0.7, 1.4].map((levelY, idx) => (
        <group key={`slab-level-${idx}`} position={[0, levelY, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[3.6, 0.12, 3.6]} />
            <meshStandardMaterial
              color={slabColor}
              roughness={0.7}
              metalness={0.15}
              wireframe={isWireframe}
              transparent={isHidden}
              opacity={opacity}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 5. MEP, HVAC & Conduit Infrastructure
function MepLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 4;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = 1.7 + explosionFactor * 0.9;

  const ductColor = '#3B82F6'; // Blue Air
  const pipeColor = '#10B981'; // Green Water
  const cableColor = '#F59E0B'; // Amber Electric

  return (
    <group position={[0, yOffset, 0]}>
      {/* Primary Air Ducts */}
      <mesh position={[0.7, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 3.2, 10]} />
        <meshStandardMaterial color={ductColor} metalness={0.8} roughness={0.3} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
      </mesh>
      <mesh position={[-0.7, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 3.2, 10]} />
        <meshStandardMaterial color={ductColor} metalness={0.8} roughness={0.3} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
      </mesh>

      {/* Hydraulic & Water Risers */}
      <mesh position={[0, 0.4, 0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 3.2, 10]} />
        <meshStandardMaterial color={pipeColor} metalness={0.7} roughness={0.3} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
      </mesh>

      {/* High-Voltage Cable Busway */}
      <mesh position={[0, 0.4, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 3.2, 10]} />
        <meshStandardMaterial color={cableColor} metalness={0.8} roughness={0.2} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
      </mesh>
    </group>
  );
}

// 6. Unitized Curtain Wall Facade
function FacadeLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 5;
  const opacity = isHidden ? 0.1 : (isLight ? 0.45 : 0.65);
  const yOffset = 2.7 + explosionFactor * 1.6;

  const glassColor = isLight ? '#7FB3D5' : '#C8A96B';

  return (
    <group position={[0, yOffset, 0]}>
      {/* 4 Glass Curtain Wall Panels */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3.8, 2.2, 3.8]} />
        <meshPhysicalMaterial
          color={glassColor}
          transmission={0.85}
          opacity={opacity}
          transparent
          roughness={0.08}
          metalness={0.15}
          ior={1.52}
          wireframe={isWireframe}
        />
      </mesh>

      {/* Aluminum Mullion Grid */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3.82, 2.22, 3.82]} />
        <meshStandardMaterial
          color={isLight ? '#333333' : '#FFFFFF'}
          wireframe
          transparent
          opacity={isHidden ? 0.05 : 0.4}
        />
      </mesh>
    </group>
  );
}

// 7. Rooftop Crown, Tower Crane & Telemetry Beacon
function RooftopLayer({ explosionFactor, activeFilter, isWireframe, isLight }: LayerProps) {
  const isHidden = activeFilter !== null && activeFilter !== 6;
  const opacity = isHidden ? 0.15 : 1.0;
  const yOffset = 3.9 + explosionFactor * 2.4;

  const craneRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (craneRef.current) {
      craneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.6;
    }
  });

  const goldColor = isLight ? '#A27B38' : '#C8A96B';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Helipad / Roof Slab */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.15, 24]} />
        <meshStandardMaterial
          color={isLight ? '#E0E0D8' : '#222222'}
          metalness={0.3}
          roughness={0.6}
          wireframe={isWireframe}
          transparent={isHidden}
          opacity={opacity}
        />
      </mesh>

      {/* Helipad 'H' Marking */}
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.05, 32]} />
        <meshStandardMaterial color={goldColor} transparent={isHidden} opacity={opacity} />
      </mesh>

      {/* Rotating Tower Crane */}
      <group ref={craneRef} position={[0.6, 0.1, -0.6]}>
        {/* Mast */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 1.6, 8]} />
          <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
        </mesh>
        {/* Jib */}
        <mesh position={[0.7, 1.6, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.08, 0.08]} />
          <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} wireframe={isWireframe} transparent={isHidden} opacity={opacity} />
        </mesh>
        {/* Counterweight */}
        <mesh position={[-0.4, 1.6, 0]}>
          <boxGeometry args={[0.3, 0.2, 0.2]} />
          <meshStandardMaterial color={isLight ? '#333333' : '#111111'} transparent={isHidden} opacity={opacity} />
        </mesh>
      </group>
    </group>
  );
}

// Full Layered Model Assembly
function LayeredModel({
  explosionFactor,
  activeFilter,
  isWireframe,
  autoRotate,
  isLight,
}: {
  explosionFactor: number;
  activeFilter: number | null;
  isWireframe: boolean;
  autoRotate: boolean;
  isLight: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (rootRef.current && autoRotate) {
      rootRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.5, 0]}>
      <SubstructureLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <StructuralCoreLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <SteelFrameLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <SlabsLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <MepLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <FacadeLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
      <RooftopLayer explosionFactor={explosionFactor} activeFilter={activeFilter} isWireframe={isWireframe} isLight={isLight} />
    </group>
  );
}

export function LayeredConstruction3D() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const isLight = theme === 'light';

  const [explosion, setExplosion] = useState(0.45);
  const [activeFilter, setActiveFilter] = useState<number | null>(null);
  const [isWireframe, setIsWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const layersInfo = useMemo(
    () => [
      { id: 0, bg: '01 ФУНДАМЕНТ И ПИЛОТИ', en: '01 SUBSTRUCTURE & PILES', spec: 'C40/50 Concrete • 18m Piles' },
      { id: 1, bg: '02 СТОМАНОБЕТОННО ЯДРО', en: '02 STRUCTURAL SHEAR CORE', spec: 'Seismic Core • 42.8m Height' },
      { id: 2, bg: '03 СТОМАНЕН КАРКАС', en: '03 STRUCTURAL STEEL FRAME', spec: 'S355 Structural Steel Nodes' },
      { id: 3, bg: '04 ПРЕДВАРИТЕЛНО НАПРЕГНАТИ ПЛОЧИ', en: '04 POST-TENSIONED SLABS', spec: '±1.0mm Deflection Tolerance' },
      { id: 4, bg: '05 ОВК И ИНСТАЛАЦИОННИ ТРАСЕТА', en: '05 MEP & HVAC NETWORKS', spec: '4D BIM LOD 400 Coordinated' },
      { id: 5, bg: '06 ОКАЧЕНА ЕНЕРГИЙНА ФАСАДА', en: '06 UNITIZED CURTAIN WALL', spec: 'Triple-Glazed Solar Control' },
      { id: 6, bg: '07 ПОКРИВ, КРАН И ТЕЛЕМЕТРИЯ', en: '07 ROOFTOP & TELEMETRY', spec: 'Automated Site Telemetry' },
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
            onClick={() => setIsWireframe(!isWireframe)}
            className={`px-3 py-1.5 border transition-all ${
              isWireframe
                ? 'bg-gold text-obsidian font-bold border-gold'
                : 'bg-charcoal text-concrete border-white/10 hover:text-offwhite'
            }`}
          >
            {isWireframe ? 'X-RAY WIREFRAME: ON' : 'X-RAY: OFF'}
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 border transition-all ${
              autoRotate
                ? 'bg-charcoal text-gold border-gold/40'
                : 'bg-charcoal text-concrete border-white/10'
            }`}
          >
            {autoRotate ? 'ROTATE: ON' : 'PAUSED'}
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Canvas */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Canvas gl={{ antialias: true, alpha: true }}>
          <PerspectiveCamera makeDefault position={[6.5, 4.2, 7.8]} fov={38} />
          <ambientLight intensity={isLight ? 0.9 : 0.6} />
          <directionalLight position={[10, 15, 8]} intensity={isLight ? 1.8 : 1.4} />
          <directionalLight position={[-8, 6, -6]} intensity={0.6} color={isLight ? '#F5E6CC' : '#C8A96B'} />
          <pointLight position={[0, -2, 0]} intensity={1.2} color="#C8A96B" />

          <LayeredModel
            explosionFactor={explosion}
            activeFilter={activeFilter}
            isWireframe={isWireframe}
            autoRotate={autoRotate}
            isLight={isLight}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2 + 0.05}
            minPolarAngle={Math.PI / 8}
            rotateSpeed={0.6}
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
            onClick={() => setActiveFilter(null)}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase border transition-all ${
              activeFilter === null
                ? 'bg-gold text-obsidian font-bold border-gold shadow-sm'
                : 'bg-charcoal text-concrete border-white/10 hover:border-white/30'
            }`}
          >
            {language === 'bg' ? 'ВСИЧКИ СЛОЕВЕ' : 'ALL LAYERS'}
          </button>

          {layersInfo.map((l) => {
            const isSelected = activeFilter === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveFilter(isSelected ? null : l.id)}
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
