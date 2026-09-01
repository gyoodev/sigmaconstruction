'use client';

import React, { Suspense, useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { SigmaMonumentHero3D } from './SigmaMonumentHero3D';

interface BlueprintBuildingSceneProps {
  interactive?: boolean;
  fixedPhase?: number; // Optional override 0 to 1
  selectedPhaseIndex?: number; // 1 to 4
  fixedExplosion?: number; // Optional explosion override 0 to 1
  autoRotate?: boolean;
  className?: string;
  onPhaseChange?: (phaseIndex: number, phaseName: string) => void;
}

function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-obsidian/60 backdrop-blur-sm z-10">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border border-gold/40 border-t-gold rounded-full animate-spin" />
        <span className="font-mono text-xs tracking-widest text-gold uppercase">INITIALIZING SIGMA 3D MONOLITH...</span>
      </div>
    </div>
  );
}

export function BlueprintBuildingScene({
  interactive = true,
  fixedPhase,
  selectedPhaseIndex,
  fixedExplosion,
  autoRotate = true,
  className = 'w-full h-full min-h-[500px]',
  onPhaseChange,
}: BlueprintBuildingSceneProps) {
  const [scrollProgress, setScrollProgress] = useState<number>(fixedPhase ?? 0.45);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Sync selectedPhaseIndex when user clicks a phase button
  useEffect(() => {
    if (selectedPhaseIndex !== undefined) {
      const phaseMap: Record<number, number> = {
        1: 0.15,
        2: 0.45,
        3: 0.75,
        4: 1.0,
      };
      setScrollProgress(phaseMap[selectedPhaseIndex] ?? 0.5);
    }
  }, [selectedPhaseIndex]);

  // Handle scroll progress
  useEffect(() => {
    if (fixedPhase !== undefined) {
      setScrollProgress(fixedPhase);
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const progress = Math.min(1, Math.max(0, scrollY / (windowHeight * 0.9)));
      setScrollProgress(progress);

      if (onPhaseChange) {
        if (progress < 0.25) {
          onPhaseChange(1, '01 Σ-МОНОЛИТ & ЧЕРТЕЖ');
        } else if (progress < 0.5) {
          onPhaseChange(2, '02 СТОМАНЕН КАРКАС');
        } else if (progress < 0.75) {
          onPhaseChange(3, '03 ЕНЕРГИЙНА ФАСАДА');
        } else {
          onPhaseChange(4, '04 ЗАВЪРШЕНА СТРУКТУРА');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [fixedPhase, onPhaseChange]);

  // Handle mouse movement for subtle parallax
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width) * 2 - 1;
    const y = -(((clientY - top) / height) * 2 - 1);
    setMousePos({ x, y });
  }, []);

  if (!isClient) {
    return <div className={`relative ${className} bg-obsidian/40`} />;
  }

  const explosionVal = fixedExplosion !== undefined ? fixedExplosion : scrollProgress * 0.5;

  return (
    <div
      className={`relative ${className} select-none cursor-grab active:cursor-grabbing`}
      onMouseMove={handleMouseMove}
      data-cursor-text="DRAG / EXPLORE"
    >
      <Suspense fallback={<SceneLoader />}>
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          <PerspectiveCamera makeDefault position={[7.2, 4.6, 8.4]} fov={37} />

          <SigmaMonumentHero3D
            progress={scrollProgress}
            explosionFactor={explosionVal}
            mousePos={mousePos}
            autoRotate={autoRotate}
          />

          {interactive && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 2 + 0.05}
              minPolarAngle={Math.PI / 6}
              rotateSpeed={0.5}
              dampingFactor={0.05}
            />
          )}
        </Canvas>
      </Suspense>
    </div>
  );
}
