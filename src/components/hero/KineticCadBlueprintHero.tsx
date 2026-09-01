'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  DraftingCompass,
  Layers,
  Activity,
  Compass,
  Sparkles,
  Maximize2,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Eye,
  Sliders,
  Crosshair,
} from 'lucide-react';

interface KineticCadBlueprintHeroProps {
  onPhaseChange?: (phaseIndex: number, phaseName: string) => void;
  selectedPhaseIndex?: number;
}

export function KineticCadBlueprintHero({
  onPhaseChange,
  selectedPhaseIndex,
}: KineticCadBlueprintHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const { language } = useLanguage();
  const isLight = theme === 'light';

  const [activeStage, setActiveStage] = useState<number>(selectedPhaseIndex || 1);
  const [mouseCoord, setMouseCoord] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [activeMode, setActiveMode] = useState<'cad' | 'stress' | 'grid'>('cad');

  // Stages Dictionary
  const stages = [
    {
      id: 1,
      code: 'PH-01',
      title: language === 'bg' ? '01 ФУНДАМЕНТИ & СОНДАЖИ' : '01 FOUNDATIONS & PILING',
      sub: language === 'bg' ? '16 стоманобетонни пилота • C35/45' : '16 Deep Bored Piles • C35/45',
      nodes: 48,
      stress: '0.12 MPa',
    },
    {
      id: 2,
      code: 'PH-02',
      title: language === 'bg' ? '02 СТОМАНОБЕТОННО ЯДРО' : '02 SHEAR CORE & STEEL',
      sub: language === 'bg' ? '42.8m сеизмично ядро • S355 стомана' : '42.8m Seismic Core • S355 Steel',
      nodes: 112,
      stress: '2.45 MPa',
    },
    {
      id: 3,
      code: 'PH-03',
      title: language === 'bg' ? '03 4D MEP & ИНСТАЛАЦИИ' : '03 MEP & FLOOR DECKS',
      sub: language === 'bg' ? 'ОВК канали • Предварително напрегнати' : 'HVAC Conduits • Post-Tensioned',
      nodes: 184,
      stress: '4.10 MPa',
    },
    {
      id: 4,
      code: 'PH-04',
      title: language === 'bg' ? '04 ЕНЕРГИЙНА ФАСАДА & КРАН' : '04 ENVELOPE & TOWER CRANE',
      sub: language === 'bg' ? 'Saint-Gobain троен стъклопакет • LOD 400' : 'Saint-Gobain Triple Glazing • LOD 400',
      nodes: 260,
      stress: '5.80 MPa (Nominal)',
    },
  ];

  // Sync external selected phase
  useEffect(() => {
    if (selectedPhaseIndex !== undefined) {
      setActiveStage(selectedPhaseIndex);
    }
  }, [selectedPhaseIndex]);

  const handleStageSelect = (stageId: number) => {
    setActiveStage(stageId);
    const stageObj = stages.find((s) => s.id === stageId);
    if (onPhaseChange && stageObj) {
      onPhaseChange(stageId, stageObj.title);
    }
  };

  // Mouse move handler for interactive CAD drafting crosshairs
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((x / rect.width) * 2 - 1);
    const ry = -((y / rect.height) * 2 - 1);
    setMouseCoord({ x, y, rx, ry });
  }, []);

  // --------------------------------------------------------------------------
  // Canvas2D Interactive Vector CAD Drafting Engine
  // --------------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Render loop
    const render = () => {
      time += 0.02;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      // Colors based on theme
      const gridColor = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.03)';
      const subGridColor = isLight ? 'rgba(158, 119, 40, 0.08)' : 'rgba(200, 169, 107, 0.06)';
      const goldColor = isLight ? '#9E7728' : '#C8A96B';
      const cyanColor = isLight ? '#0284C7' : '#38BDF8';
      const greenColor = isLight ? '#059669' : '#10B981';
      const strokeColor = isLight ? 'rgba(20, 20, 20, 0.85)' : 'rgba(240, 240, 240, 0.85)';
      const dimColor = isLight ? 'rgba(0, 0, 0, 0.35)' : 'rgba(255, 255, 255, 0.25)';

      // 1. Draw Architectural Coordinate Grid & Axis
      const gridSize = 40;
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = gridColor;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Animated Laser Scanner Sweep Plane
      const sweepY = (Math.sin(time * 0.8) * 0.5 + 0.5) * height;
      ctx.beginPath();
      ctx.strokeStyle = isLight ? 'rgba(158, 119, 40, 0.3)' : 'rgba(200, 169, 107, 0.25)';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 4]);
      ctx.moveTo(0, sweepY);
      ctx.lineTo(width, sweepY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Laser Sweep Indicator Label
      ctx.font = '10px monospace';
      ctx.fillStyle = goldColor;
      ctx.fillText(`LIDAR SCAN ALTITUDE: ${(height - sweepY).toFixed(1)}MM`, width - 240, sweepY - 6);

      // 3. Central Isometric Architectural Building Drawing
      // Center origin in the right hemisphere of the hero
      const originX = width * 0.62;
      const originY = height * 0.58;

      const iso = (ix: number, iy: number, iz: number) => {
        // Isometric projection formula:
        // screenX = originX + (ix - iz) * cos(30 deg)
        // screenY = originY + (ix + iz) * sin(30 deg) - iy
        const angle = Math.PI / 6;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const sx = originX + (ix - iz) * cosA * 26;
        const sy = originY + (ix + iz) * sinA * 26 - iy * 26;
        return { x: sx, y: sy };
      };

      // Helper function to draw projected 3D wireframe box
      const drawIsoBox = (
        bx: number,
        by: number,
        bz: number,
        bw: number,
        bh: number,
        bd: number,
        color: string,
        fillColor?: string,
        dash?: number[]
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        if (dash) ctx.setLineDash(dash);

        const p1 = iso(bx, by, bz);
        const p2 = iso(bx + bw, by, bz);
        const p3 = iso(bx + bw, by, bz + bd);
        const p4 = iso(bx, by, bz + bd);

        const p5 = iso(bx, by + bh, bz);
        const p6 = iso(bx + bw, by + bh, bz);
        const p7 = iso(bx + bw, by + bh, bz + bd);
        const p8 = iso(bx, by + bh, bz + bd);

        // Fill top deck if specified
        if (fillColor) {
          ctx.fillStyle = fillColor;
          ctx.beginPath();
          ctx.moveTo(p5.x, p5.y);
          ctx.lineTo(p6.x, p6.y);
          ctx.lineTo(p7.x, p7.y);
          ctx.lineTo(p8.x, p8.y);
          ctx.closePath();
          ctx.fill();

          // Left Face
          ctx.beginPath();
          ctx.moveTo(p4.x, p4.y);
          ctx.lineTo(p8.x, p8.y);
          ctx.lineTo(p7.x, p7.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
        }

        // Draw Frame Lines
        ctx.beginPath();
        // Bottom Base
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();

        // Top Deck
        ctx.moveTo(p5.x, p5.y);
        ctx.lineTo(p6.x, p6.y);
        ctx.lineTo(p7.x, p7.y);
        ctx.lineTo(p8.x, p8.y);
        ctx.closePath();

        // Vertical Pillars
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p5.x, p5.y);
        ctx.moveTo(p2.x, p2.y);
        ctx.lineTo(p6.x, p6.y);
        ctx.moveTo(p3.x, p3.y);
        ctx.lineTo(p7.x, p7.y);
        ctx.moveTo(p4.x, p4.y);
        ctx.lineTo(p8.x, p8.y);

        ctx.stroke();
        ctx.restore();
      };

      // --- PHASE 1: GEOTECHNICAL BASE & FOUNDATION PILES ---
      // Ground foundation mat
      drawIsoBox(-5, -0.6, -5, 10, 0.6, 10, goldColor, isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)');

      // 16 Bored foundation micro-piles extending into bedrock
      const pileFill = isLight ? 'rgba(158,119,40,0.15)' : 'rgba(200,169,107,0.15)';
      [-4, -1.5, 1.5, 4].forEach((px) => {
        [-4, -1.5, 1.5, 4].forEach((pz) => {
          drawIsoBox(px - 0.2, -3.2, pz - 0.2, 0.4, 2.6, 0.4, dimColor, pileFill, [2, 2]);
        });
      });

      // Bedrock stratum guidelines
      ctx.beginPath();
      const b1 = iso(-5, -3.2, -5);
      const b2 = iso(5, -3.2, -5);
      const b3 = iso(5, -3.2, 5);
      const b4 = iso(-5, -3.2, 5);
      ctx.strokeStyle = dimColor;
      ctx.lineWidth = 0.6;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.lineTo(b3.x, b3.y);
      ctx.lineTo(b4.x, b4.y);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // --- PHASE 2: CENTRAL MONOLITHIC SHEAR CORE & STEEL SKELETON ---
      if (activeStage >= 2) {
        // Monolithic Concrete Core
        const coreFill = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)';
        drawIsoBox(-1.5, 0, -1.5, 3, 10.5, 3, goldColor, coreFill);

        // Core Elevator Shaft Cutout
        drawIsoBox(-0.6, 0, 1.4, 1.2, 10.2, 0.2, cyanColor);

        // Perimeter Heavy Steel Columns
        [-3.6, 3.6].forEach((cx) => {
          [-3.6, 3.6].forEach((cz) => {
            drawIsoBox(cx - 0.25, 0, cz - 0.25, 0.5, 9.8, 0.5, strokeColor);
          });
        });

        // Diagonal Seismic Wind Bracing Trusses (K-Bracing)
        ctx.save();
        ctx.strokeStyle = goldColor;
        ctx.lineWidth = 1;
        [0, 2.5, 5.0, 7.5].forEach((ly) => {
          const pA = iso(-3.6, ly, 3.6);
          const pB = iso(3.6, ly + 2.5, 3.6);
          const pC = iso(3.6, ly, 3.6);
          const pD = iso(-3.6, ly + 2.5, 3.6);
          ctx.beginPath();
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.moveTo(pC.x, pC.y);
          ctx.lineTo(pD.x, pD.y);
          ctx.stroke();
        });
        ctx.restore();
      }

      // --- PHASE 3: MULTI-TIER FLOOR DECKS & 4D MEP NETWORKS ---
      if (activeStage >= 3) {
        // Floor Slabs Level 1, 2, 3, 4
        [2.5, 5.0, 7.5, 10.0].forEach((floorY) => {
          drawIsoBox(-3.8, floorY, -3.8, 7.6, 0.3, 7.6, strokeColor, isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)');
        });

        // 4D MEP Conduit Line Trajectories (Cyan Air, Green Water, Amber Electric)
        ctx.save();
        ctx.lineWidth = 1.5;
        // Cyan Air Ducts
        ctx.strokeStyle = cyanColor;
        ctx.beginPath();
        const d1 = iso(-2.2, 5.4, -3.2);
        const d2 = iso(2.2, 5.4, -3.2);
        const d3 = iso(2.2, 5.4, 2.2);
        ctx.moveTo(d1.x, d1.y);
        ctx.lineTo(d2.x, d2.y);
        ctx.lineTo(d3.x, d3.y);
        ctx.stroke();

        // Green Hydraulic Risers
        ctx.strokeStyle = greenColor;
        ctx.beginPath();
        const r1 = iso(1.8, 0, 1.8);
        const r2 = iso(1.8, 10.2, 1.8);
        ctx.moveTo(r1.x, r1.y);
        ctx.lineTo(r2.x, r2.y);
        ctx.stroke();

        // Pulsing MEP Signal Nodes
        [d1, d2, d3, r2].forEach((pt, pi) => {
          const pulse = (Math.sin(time * 3 + pi) * 0.5 + 0.5) * 4 + 2;
          ctx.beginPath();
          ctx.fillStyle = goldColor;
          ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // --- PHASE 4: UNITIZED GLASS CURTAIN WALL & ROOFTOP TOWER CRANE ---
      if (activeStage >= 4) {
        // Glass Curtain Wall Double-Skin Outline
        const glassStroke = isLight ? 'rgba(2, 132, 199, 0.5)' : 'rgba(56, 189, 248, 0.6)';
        const glassFill = isLight ? 'rgba(2, 132, 199, 0.06)' : 'rgba(56, 189, 248, 0.08)';
        drawIsoBox(-3.9, 0.4, -3.9, 7.8, 9.8, 7.8, glassStroke, glassFill);

        // Rooftop Tower Crane
        const craneBase = iso(2.2, 10.3, -2.2);
        const cranePeak = iso(2.2, 15.2, -2.2);
        const craneJibTip = iso(-4.2, 14.2, -2.2);
        const craneCounter = iso(4.8, 14.2, -2.2);

        ctx.save();
        ctx.strokeStyle = goldColor;
        ctx.lineWidth = 1.8;

        // Mast
        ctx.beginPath();
        ctx.moveTo(craneBase.x, craneBase.y);
        ctx.lineTo(cranePeak.x, cranePeak.y);
        ctx.stroke();

        // Jib & Counter-Jib
        ctx.beginPath();
        ctx.moveTo(craneCounter.x, craneCounter.y);
        ctx.lineTo(craneJibTip.x, craneJibTip.y);
        ctx.stroke();

        // Crane Cable & Hoisted Payload
        const hoistProgress = Math.sin(time * 1.5) * 1.2 + 12.0;
        const hoistPoint = iso(-2.5, 14.2, -2.2);
        const loadPoint = iso(-2.5, hoistProgress, -2.2);

        ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(hoistPoint.x, hoistPoint.y);
        ctx.lineTo(loadPoint.x, loadPoint.y);
        ctx.stroke();

        // Suspended Concrete Precast Deck
        drawIsoBox(-3.1, hoistProgress - 0.3, -2.8, 1.2, 0.25, 1.2, goldColor, isLight ? '#E5E5DF' : '#262626');
        ctx.restore();
      }

      // 4. Draw Dimension Measurement Callouts & Calipers
      ctx.save();
      ctx.font = '10px monospace';
      ctx.fillStyle = goldColor;
      ctx.strokeStyle = goldColor;
      ctx.lineWidth = 0.8;

      // Base Width Dimension Line
      const pDim1 = iso(-5, -0.6, 5.8);
      const pDim2 = iso(5, -0.6, 5.8);
      ctx.beginPath();
      ctx.moveTo(pDim1.x, pDim1.y);
      ctx.lineTo(pDim2.x, pDim2.y);
      ctx.stroke();
      ctx.fillText('SPAN: 38.40 M', (pDim1.x + pDim2.x) / 2 - 35, (pDim1.y + pDim2.y) / 2 + 14);

      // Height Elevation Dimension Line
      const pHeight1 = iso(-5.6, 0, 5);
      const pHeight2 = iso(-5.6, activeStage >= 4 ? 15.2 : 10.5, 5);
      ctx.beginPath();
      ctx.moveTo(pHeight1.x, pHeight1.y);
      ctx.lineTo(pHeight2.x, pHeight2.y);
      ctx.stroke();
      ctx.fillText(`ELEVATION: +${(activeStage * 35.7).toFixed(1)}M`, pHeight2.x - 110, (pHeight1.y + pHeight2.y) / 2);
      ctx.restore();

      // 5. Interactive Drafting Crosshair Cursor Following
      if (isHovered) {
        ctx.save();
        ctx.strokeStyle = goldColor;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([4, 4]);

        // Full Horizontal Line
        ctx.beginPath();
        ctx.moveTo(0, mouseCoord.y);
        ctx.lineTo(width, mouseCoord.y);
        ctx.stroke();

        // Full Vertical Line
        ctx.beginPath();
        ctx.moveTo(mouseCoord.x, 0);
        ctx.lineTo(mouseCoord.x, height);
        ctx.stroke();

        // Center Drafting Reticle Ring
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(mouseCoord.x, mouseCoord.y, 16, 0, Math.PI * 2);
        ctx.stroke();

        // Coordinates Label next to cursor
        ctx.font = '10px monospace';
        ctx.fillStyle = goldColor;
        ctx.fillText(
          `X: ${mouseCoord.x.toFixed(1)}MM | Y: ${mouseCoord.y.toFixed(1)}MM`,
          mouseCoord.x + 22,
          mouseCoord.y - 10
        );
        ctx.fillText(`CAD MODE: 4D BIM LOD 400`, mouseCoord.x + 22, mouseCoord.y + 6);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeStage, isHovered, mouseCoord, isLight]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-full min-h-[580px] select-none overflow-hidden cursor-crosshair"
    >
      {/* Dynamic 2D Vector Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0" />

      {/* Floating Modern Interactive HUD Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none p-4 sm:p-8 flex flex-col justify-between font-mono text-[11px] uppercase tracking-wider text-concrete">
        {/* Top HUD Line */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 px-3.5 py-2 bg-charcoal/85 backdrop-blur-md border border-white/10 shadow-lg pointer-events-auto">
            <DraftingCompass className="w-3.5 h-3.5 text-gold animate-spin-slow" />
            <span className="text-offwhite font-bold">4D CAD ENGINE // Σ-ARCH</span>
            <span className="text-white/20">|</span>
            <span className="text-emerald-400 font-semibold">60 FPS VECTOR PIPELINE</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 px-3.5 py-2 bg-charcoal/85 backdrop-blur-md border border-white/10 shadow-lg pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
            <span className="text-concrete">{language === 'bg' ? 'СЕИЗМИЧЕН АНАЛИЗ:' : 'SEISMIC CALCULUS:'}</span>
            <span className="text-offwhite font-bold">{stages[activeStage - 1].stress}</span>
          </div>
        </div>

        {/* Center-Right: 4D Construction Phase Sequencer */}
        <div className="flex justify-end pointer-events-auto">
          <div className="hidden lg:flex flex-col gap-3 bg-charcoal/90 backdrop-blur-xl p-5 border border-white/15 max-w-sm shadow-2xl shadow-black/60">
            {/* Header */}
            <div className="flex items-center justify-between text-[11px] text-gold border-b border-white/10 pb-2.5">
              <span className="flex items-center gap-2 font-bold">
                <Layers className="w-3.5 h-3.5 text-gold" />
                {language === 'bg' ? '4D CAD СТРАТИГРАФИЯ' : '4D CAD STRATIGRAPHY'}
              </span>
              <span className="text-gold/80 flex items-center gap-1 text-[10px] px-2 py-0.5 bg-gold/10 border border-gold/30">
                <Sparkles className="w-2.5 h-2.5" /> BIM LOD 400
              </span>
            </div>

            {/* Interactive Stages Sequence */}
            <div className="flex flex-col gap-2">
              {stages.map((stg) => {
                const isActive = activeStage === stg.id;
                return (
                  <button
                    key={`cad-stg-${stg.id}`}
                    type="button"
                    onClick={() => handleStageSelect(stg.id)}
                    className={`text-left p-3 border transition-all duration-300 flex items-center justify-between group ${
                      isActive
                        ? 'bg-gold/15 border-gold text-gold font-bold shadow-md shadow-gold/10'
                        : 'bg-obsidian/40 border-white/10 text-concrete hover:border-white/25 hover:text-offwhite'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] ${isActive ? 'text-gold font-black' : 'text-concrete'}`}>
                          {stg.code}
                        </span>
                        <span className="text-xs tracking-wider text-offwhite group-hover:text-gold transition-colors">
                          {stg.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-concrete/70 block normal-case font-sans">
                        {stg.sub}
                      </span>
                    </div>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ml-3 flex-shrink-0 transition-all ${
                        isActive ? 'bg-gold ring-4 ring-gold/30' : 'bg-white/10 group-hover:bg-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Realtime Stress Telemetry */}
            <div className="space-y-1.5 text-[9px] pt-2 border-t border-white/10">
              <div className="flex justify-between">
                <span className="text-concrete">{language === 'bg' ? 'АКТИВНИ ВЪЗЛИ:' : 'ACTIVE CAD NODES:'}</span>
                <span className="text-emerald-400 font-bold">{stages[activeStage - 1].nodes} NODES</span>
              </div>
              <div className="flex justify-between">
                <span className="text-concrete">{language === 'bg' ? 'ЕВРОКОД СЪОТВЕТСТВИЕ:' : 'EUROCODE COMPLIANCE:'}</span>
                <span className="text-gold font-semibold">EN 1992 / EN 1998</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom HUD Line */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 px-3.5 py-2 bg-charcoal/85 backdrop-blur-md border border-white/10 shadow-lg pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-offwhite font-bold">{stages[activeStage - 1].title}</span>
            <span className="text-white/20">/</span>
            <span className="text-gold font-semibold">LOD 400</span>
          </div>

          <div className="hidden md:flex items-center gap-2.5 px-3.5 py-2 bg-charcoal/85 backdrop-blur-md border border-white/10 shadow-lg pointer-events-auto">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" />
            <span className="text-offwhite font-semibold">
              {language === 'bg' ? 'ПРЕЦИЗЕН ВЕКТОРЕН ЧЕРТЕЖ' : 'SURGICAL VECTOR DRAFTING'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
