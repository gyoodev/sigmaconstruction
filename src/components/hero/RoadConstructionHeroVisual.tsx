'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Gauge,
  Thermometer,
  Layers,
  Radio,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Truck,
  Ruler,
  Sparkles,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface RoadConstructionHeroVisualProps {
  onPhaseSelect?: (index: number) => void;
}

interface ConstructionPhase {
  id: string;
  nameBg: string;
  nameEn: string;
  layerBg: string;
  layerEn: string;
  depth: string;
  temp: string;
  density: string;
  tolerance: string;
  machinery: string;
  descriptionBg: string;
  descriptionEn: string;
  color: string;
}

const PHASES: ConstructionPhase[] = [
  {
    id: 'subgrade',
    nameBg: '01 / МАСОВ ИЗКОП & ЗЕМНО ЛЕГЛО',
    nameEn: '01 / SUBGRADE & EARTH CUT',
    layerBg: 'Земна основа & Дренаж',
    layerEn: 'Compacted Subgrade & Drainage',
    depth: '50 — 120 cm',
    temp: '18°C (Околна)',
    density: '98.2% Proctor',
    tolerance: '± 5.0 mm',
    machinery: 'CAT 336 36t Багер & Дъмпери',
    descriptionBg: 'Отнемане на хумусен пласт, масов изкоп на скално-глинести маси, профилиране на откоси и полагане на дренажен геотекстил.',
    descriptionEn: 'Bulk earthmoving, heavy excavation, slope trimming, subgrade stabilization, and installation of non-woven geotextile grids.',
    color: '#8D6E63',
  },
  {
    id: 'subbase',
    nameBg: '02 / ТРОШЕНОКАМЕННА ОСНОВА 0-63',
    nameEn: '02 / AGGREGATE SUB-BASE 0-63',
    layerBg: 'Несвързан минерален пласт',
    layerEn: 'Crushed Stone Aggregate (0-63mm)',
    depth: '25 — 35 cm',
    temp: '22°C (Околна)',
    density: '99.5% Proctor',
    tolerance: '± 3.0 mm',
    machinery: 'CAT 140M Грейдер 3D GPS',
    descriptionBg: 'Разстилане на фракциониран трошен камък 0-63 мм с автоматизирано 3D лазерно нивелиране и тежко виброуплътняване.',
    descriptionEn: 'Spreading and grading 0-63mm crushed stone with Trimble 3D laser-guided motor graders and heavy vibratory rollers.',
    color: '#B0BEC5',
  },
  {
    id: 'binder',
    nameBg: '03 / БИТУМИЗИРАН БИНДЕР & БОРДЮРИ',
    nameEn: '03 / BITUMINOUS BINDER & CURBS',
    layerBg: 'Асфалтобетон за долен пласт (AC 22)',
    layerEn: 'Dense Bitumen Binder Course (AC 22)',
    depth: '6 — 8 cm',
    temp: '155°C (Гореща смес)',
    density: '99.7% Proctor',
    tolerance: '± 2.0 mm',
    machinery: 'Vögele Super 2100 & Hamm HD+',
    descriptionBg: 'Полагане на свързващ асфалтов пласт с висока носимоспособност, монтаж на пътни бордюри и монолитни отводнителни улеи.',
    descriptionEn: 'Hot-mix asphalt binder placement resisting shear stresses, mechanical curb laying, and reinforced drainage channels.',
    color: '#546E7A',
  },
  {
    id: 'wearing',
    nameBg: '04 / ИЗНОСВАЩ АСФАЛТ & МАРКИРОВКА',
    nameEn: '04 / WEARING COURSE & MARKINGS',
    layerBg: 'Сплитмастик SMA 11 (PmB)',
    layerEn: 'Stone Mastic Asphalt SMA 11 (PmB)',
    depth: '4 cm плътен пласт',
    temp: '162°C (Оптимална)',
    density: '99.9% Proctor',
    tolerance: '± 1.0 mm',
    machinery: 'Hamm Тандем Валяк & Маркировъчна машина',
    descriptionBg: 'Полагане на плътен сплитмастик с полимер-модифициран битум за максимално сцепление, нисък шум и термопластична маркировка с перли.',
    descriptionEn: 'High-friction polymer-modified stone mastic asphalt SMA 11 with micro-grooving, acoustic damping, and retroreflective thermoplastic stripes.',
    color: '#D4AF37',
  },
];

export function RoadConstructionHeroVisual({ onPhaseSelect }: RoadConstructionHeroVisualProps) {
  const { language } = useLanguage();
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(3); // Default to finished/active wearing layer
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-cycle through road construction phases
  useEffect(() => {
    if (!isPlaying) return;

    const interval = 5500; // 5.5 seconds per phase
    const stepTime = 50;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += stepTime;
      setProgress((elapsed / interval) * 100);

      if (elapsed >= interval) {
        elapsed = 0;
        setProgress(0);
        setActivePhaseIndex((prev) => {
          const next = (prev + 1) % PHASES.length;
          onPhaseSelect?.(next);
          return next;
        });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPlaying, onPhaseSelect]);

  const currentPhase = PHASES[activePhaseIndex];

  // Dynamic 2.5D Highway Perspective & Asphalt Paving Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let tick = 0;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      tick += 0.015;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      // 1. Perspective Horizon & Night Road Ambience
      const horizonY = height * 0.28;
      const roadVanishingX = width * 0.52;

      // Dark Asphalt Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#0B0D11');
      skyGrad.addColorStop(1, '#14181F');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY);

      // Distant Horizon Glow (Highway Lights & Machinery beacons)
      const beaconGlow = ctx.createRadialGradient(
        roadVanishingX,
        horizonY,
        5,
        roadVanishingX,
        horizonY,
        width * 0.6
      );
      beaconGlow.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
      beaconGlow.addColorStop(0.5, 'rgba(229, 169, 60, 0.05)');
      beaconGlow.addColorStop(1, 'rgba(11, 13, 17, 0)');
      ctx.fillStyle = beaconGlow;
      ctx.fillRect(0, 0, width, horizonY + 40);

      // 2. Earth Embankment Slopes (Cut & Fill)
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 20);
      ctx.lineTo(width, horizonY + 20);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.fillStyle = '#171B22';
      ctx.fill();

      // Topographic Contour Lines on Embankment
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const yOffset = horizonY + 30 + i * 45;
        ctx.beginPath();
        ctx.moveTo(0, yOffset + Math.sin(tick + i) * 6);
        ctx.bezierCurveTo(
          width * 0.25,
          yOffset - 12,
          width * 0.75,
          yOffset + 12,
          width,
          yOffset - 4
        );
        ctx.stroke();
      }

      // 3. Trapezoidal Roadway Geometry (Receding perspective)
      const roadTopWidth = 70;
      const roadBottomLeft = width * 0.04;
      const roadBottomRight = width * 0.96;
      const roadTopLeft = roadVanishingX - roadTopWidth / 2;
      const roadTopRight = roadVanishingX + roadTopWidth / 2;

      // Base Subgrade Shadow
      ctx.beginPath();
      ctx.moveTo(roadTopLeft - 18, horizonY);
      ctx.lineTo(roadTopRight + 18, horizonY);
      ctx.lineTo(roadBottomRight + 35, height - 35);
      ctx.lineTo(roadBottomLeft - 35, height - 35);
      ctx.closePath();
      ctx.fillStyle = '#0F1217';
      ctx.fill();

      // 4. Compacted Aggregate / Crushed Stone Base Texture
      const subbaseGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      subbaseGrad.addColorStop(0, '#242A35');
      subbaseGrad.addColorStop(1, '#1A1E26');
      ctx.fillStyle = subbaseGrad;
      ctx.beginPath();
      ctx.moveTo(roadTopLeft - 8, horizonY);
      ctx.lineTo(roadTopRight + 8, horizonY);
      ctx.lineTo(roadBottomRight + 12, height - 38);
      ctx.lineTo(roadBottomLeft - 12, height - 38);
      ctx.closePath();
      ctx.fill();

      // 5. Fresh Hot-Mix Asphalt Mat (Dense Black/Charcoal with warm polymer shimmer)
      const paverProgress = 0.35 + Math.sin(tick * 0.6) * 0.22; // Dynamic paving line
      const paverY = horizonY + (height - 38 - horizonY) * paverProgress;
      const paverT = (paverY - horizonY) / (height - 38 - horizonY);

      const curRoadLeft = roadTopLeft + (roadBottomLeft - roadTopLeft) * paverT;
      const curRoadRight = roadTopRight + (roadBottomRight - roadTopRight) * paverT;

      // Unpaved portion vs Paved portion
      const asphaltGrad = ctx.createLinearGradient(0, paverY, 0, height);
      asphaltGrad.addColorStop(0, '#15171C');
      asphaltGrad.addColorStop(0.3, '#101216');
      asphaltGrad.addColorStop(1, '#0C0E12');

      ctx.beginPath();
      ctx.moveTo(curRoadLeft, paverY);
      ctx.lineTo(curRoadRight, paverY);
      ctx.lineTo(roadBottomRight, height - 38);
      ctx.lineTo(roadBottomLeft, height - 38);
      ctx.closePath();
      ctx.fillStyle = asphaltGrad;
      ctx.fill();

      // Golden Hot-Mat Molten Screed Line (Where paver places 160°C asphalt)
      ctx.beginPath();
      ctx.moveTo(curRoadLeft - 6, paverY);
      ctx.lineTo(curRoadRight + 6, paverY);
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#E5A93C';
      ctx.shadowBlur = 16;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Heat shimmer / steam motes rising from the hot asphalt screed line
      for (let s = 0; s < 9; s++) {
        const steamX = curRoadLeft + ((curRoadRight - curRoadLeft) / 10) * (s + 1);
        const steamOffset = ((tick * 40 + s * 23) % 45);
        const steamAlpha = Math.max(0, 1 - steamOffset / 45);
        ctx.beginPath();
        ctx.arc(
          steamX + Math.sin(tick * 2 + s) * 5,
          paverY - steamOffset,
          2.5 + steamOffset * 0.08,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(229, 169, 60, ${steamAlpha * 0.35})`;
        ctx.fill();
      }

      // 6. Concrete Road Curbs & Drainage Gutters (Left & Right borders)
      ctx.beginPath();
      ctx.moveTo(roadTopLeft - 6, horizonY);
      ctx.lineTo(roadTopLeft, horizonY);
      ctx.lineTo(roadBottomLeft, height - 38);
      ctx.lineTo(roadBottomLeft - 10, height - 38);
      ctx.closePath();
      ctx.fillStyle = '#404652';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(roadTopRight, horizonY);
      ctx.lineTo(roadTopRight + 6, horizonY);
      ctx.lineTo(roadBottomRight + 10, height - 38);
      ctx.lineTo(roadBottomRight, height - 38);
      ctx.closePath();
      ctx.fillStyle = '#2C323D';
      ctx.fill();

      // 7. Reflective Lane Markings (Striping moving smoothly into horizon)
      const laneMove = (tick * 1.8) % 1;
      const numDashes = 14;

      for (let i = 0; i < numDashes; i++) {
        const t1 = (i + laneMove) / numDashes;
        const t2 = (i + laneMove + 0.48) / numDashes;

        if (t1 > 1 || t1 < 0) continue;

        const y1 = paverY + (height - 38 - paverY) * t1;
        const y2 = paverY + (height - 38 - paverY) * Math.min(1, t2);

        if (y1 >= paverY && y2 <= height - 38) {
          const l1 = roadTopLeft + (roadBottomLeft - roadTopLeft) * ((y1 - horizonY) / (height - 38 - horizonY));
          const r1 = roadTopRight + (roadBottomRight - roadTopRight) * ((y1 - horizonY) / (height - 38 - horizonY));
          const centerX1 = (l1 + r1) / 2;

          const l2 = roadTopLeft + (roadBottomLeft - roadTopLeft) * ((y2 - horizonY) / (height - 38 - horizonY));
          const r2 = roadTopRight + (roadBottomRight - roadTopRight) * ((y2 - horizonY) / (height - 38 - horizonY));
          const centerX2 = (l2 + r2) / 2;

          const dashWidth = 2 + t1 * 6;

          ctx.beginPath();
          ctx.moveTo(centerX1 - dashWidth / 2, y1);
          ctx.lineTo(centerX1 + dashWidth / 2, y1);
          ctx.lineTo(centerX2 + dashWidth / 2, y2);
          ctx.lineTo(centerX2 - dashWidth / 2, y2);
          ctx.closePath();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.shadowColor = '#FFFFFF';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Outer Solid Edge Lines (European Standard Highway Marking)
      const edgeY1 = Math.max(paverY, horizonY + 20);
      const edgeY2 = height - 38;
      if (edgeY2 > edgeY1) {
        // Left solid line
        const leftEdgeT1 = (edgeY1 - horizonY) / (height - 38 - horizonY);
        const leftX1 = roadTopLeft + (roadBottomLeft - roadTopLeft) * leftEdgeT1 + 10 * leftEdgeT1;
        const leftX2 = roadBottomLeft + 10;

        ctx.beginPath();
        ctx.moveTo(leftX1, edgeY1);
        ctx.lineTo(leftX2, edgeY2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Right solid line
        const rightEdgeT1 = (edgeY1 - horizonY) / (height - 38 - horizonY);
        const rightX1 = roadTopRight + (roadBottomRight - roadTopRight) * rightEdgeT1 - 10 * rightEdgeT1;
        const rightX2 = roadBottomRight - 10;

        ctx.beginPath();
        ctx.moveTo(rightX1, edgeY1);
        ctx.lineTo(rightX2, edgeY2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // 8. 3D Laser Grading Telemetry Plane (Trimble 3D GPS Beam)
      const laserX = curRoadLeft + (curRoadRight - curRoadLeft) * (0.5 + Math.sin(tick * 1.5) * 0.42);
      ctx.beginPath();
      ctx.moveTo(laserX, paverY - 32);
      ctx.lineTo(laserX, paverY + 8);
      ctx.strokeStyle = '#00F0FF';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#00F0FF';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Laser target circle
      ctx.beginPath();
      ctx.arc(laserX, paverY - 32, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#00F0FF';
      ctx.fill();

      // 9. Front Stratigraphy Section Cut (3D Layered Roadway Slab at Bottom)
      const slabTopY = height - 38;
      const slabBottomY = height - 6;
      const slabHeight = slabBottomY - slabTopY;

      // 4 Stratigraphy strata layers drawn on front road edge
      const strataLayers = [
        { name: 'SMA 11 (4cm)', color: '#1B1E24', hRatio: 0.20, label: 'SMA 11' },
        { name: 'AC 22 Binder (6cm)', color: '#323946', hRatio: 0.25, label: 'AC 22' },
        { name: '0-63mm Base (25cm)', color: '#4E5766', hRatio: 0.30, label: '0-63 MM' },
        { name: 'Subgrade (50cm)', color: '#27221F', hRatio: 0.25, label: 'ЗЕМНО ЛЕГЛО' },
      ];

      let currentStratY = slabTopY;
      strataLayers.forEach((layer, idx) => {
        const layerH = slabHeight * layer.hRatio;
        const isSelected = activePhaseIndex === 3 - idx;

        ctx.beginPath();
        ctx.rect(roadBottomLeft - 10, currentStratY, roadBottomRight - roadBottomLeft + 20, layerH);
        ctx.fillStyle = isSelected ? '#D4AF37' : layer.color;
        ctx.fill();

        // Layer dividing line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Label inside the layer if wide enough
        ctx.font = '9px monospace';
        ctx.fillStyle = isSelected ? '#000000' : 'rgba(255, 255, 255, 0.7)';
        ctx.fillText(layer.label, roadBottomLeft + 14, currentStratY + layerH * 0.75);

        currentStratY += layerH;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activePhaseIndex]);

  const handleSelectPhase = (idx: number) => {
    setActivePhaseIndex(idx);
    setIsPlaying(false); // Pause auto-rotation when user clicks
    setProgress(0);
    onPhaseSelect?.(idx);
  };

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-b from-charcoal/90 via-obsidian/95 to-obsidian border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl flex flex-col justify-between select-none">
      {/* Top Header & Telemetry Status Bar */}
      <div className="relative z-10 px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-obsidian/60 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-gold relative" />
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-widest text-gold uppercase block font-bold">
              {language === 'bg' ? 'ИНТЕРАКТИВНО ПЪТНО ПЛАТНО В РЕАЛНО ВРЕМЕ' : 'LIVE HIGHWAY CONSTRUCTION ENGINE'}
            </span>
            <span className="font-mono text-[11px] text-offwhite/80 block">
              {language === 'bg' ? 'СТРАТИГРАФИЯ, ТЕМПЕРАТУРА & 3D ГРЕЙДИРАНЕ' : 'STRATIGRAPHY, MAT TEMP & 3D LASER TELEMETRY'}
            </span>
          </div>
        </div>

        {/* Play/Pause & Auto-Pave Controller */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-gold/15 text-gold border-gold/40 shadow-sm shadow-gold/20'
                : 'bg-white/5 text-concrete border-white/10 hover:text-offwhite'
            }`}
            title={isPlaying ? 'Pause Auto-Pave' : 'Play Auto-Pave'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-gold" />
                <span>{language === 'bg' ? 'СИМУЛАЦИЯ: ВКЛ' : 'AUTO-PAVE: ON'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>{language === 'bg' ? 'ПАУЗА' : 'PAUSED'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActivePhaseIndex(0);
              setProgress(0);
              setIsPlaying(true);
            }}
            className="p-1.5 rounded-lg border border-white/10 text-concrete hover:text-offwhite hover:bg-white/5 transition-all"
            title="Restart cycle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Perspective Visual Canvas Container */}
      <div className="relative w-full h-[320px] sm:h-[360px] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block cursor-crosshair"
        />

        {/* Ambient Corner Flare Overlays */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-gold/15 to-transparent pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-48 h-48 bg-gradient-radial from-cyan-500/10 to-transparent pointer-events-none" />

        {/* Floating Real-Time HUD Overlay Badges */}
        {/* Top-Left: Machinery Status */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-3 py-2 bg-obsidian/85 border border-white/10 backdrop-blur-md rounded-lg shadow-xl font-mono space-y-0.5"
          >
            <div className="flex items-center gap-1.5 text-[9px] text-concrete uppercase tracking-wider">
              <Truck className="w-3 h-3 text-gold" />
              <span>{language === 'bg' ? 'АКТИВНА ТЕХНИКА' : 'ACTIVE MACHINERY'}</span>
            </div>
            <div className="text-xs font-bold text-offwhite">
              {currentPhase.machinery}
            </div>
          </motion.div>
        </div>

        {/* Top-Right: Asphalt Mat Temperature */}
        <div className="absolute top-4 right-4 z-10 pointer-events-none">
          <motion.div
            key={currentPhase.temp}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-3 py-2 bg-obsidian/85 border border-gold/30 backdrop-blur-md rounded-lg shadow-xl font-mono space-y-0.5"
          >
            <div className="flex items-center gap-1.5 text-[9px] text-gold uppercase tracking-wider">
              <Flame className="w-3 h-3 text-gold animate-pulse" />
              <span>{language === 'bg' ? 'ТЕМПЕРАТУРА НА СМЕСТА' : 'MAT TEMPERATURE'}</span>
            </div>
            <div className="text-xs font-bold text-gold">
              {currentPhase.temp}
            </div>
          </motion.div>
        </div>

        {/* Bottom-Left: Proctor Density Spec */}
        <div className="absolute bottom-14 left-4 z-10 pointer-events-none">
          <motion.div
            key={currentPhase.density}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1.5 bg-obsidian/85 border border-white/10 backdrop-blur-md rounded-lg shadow-xl font-mono flex items-center gap-2"
          >
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            <div>
              <span className="text-[9px] text-concrete uppercase block">
                {language === 'bg' ? 'ПЛЪТНОСТ ПРОКТОР' : 'COMPACTION SPEC'}
              </span>
              <span className="text-xs font-bold text-emerald-400">
                {currentPhase.density}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right: 3D GPS Laser Guidance */}
        <div className="absolute bottom-14 right-4 z-10 pointer-events-none">
          <motion.div
            key={currentPhase.tolerance}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1.5 bg-obsidian/85 border border-white/10 backdrop-blur-md rounded-lg shadow-xl font-mono flex items-center gap-2"
          >
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <div>
              <span className="text-[9px] text-concrete uppercase block">
                {language === 'bg' ? '3D GPS ТОЛЕРАНС' : 'GRADE TOLERANCE'}
              </span>
              <span className="text-xs font-bold text-cyan-400">
                {currentPhase.tolerance}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Auto-cycle Progress Line */}
      <div className="relative w-full h-1 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold"
          style={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      {/* Interactive 4-Phase Stepper Strip */}
      <div className="p-4 sm:p-5 bg-charcoal/80 border-t border-white/10 space-y-4">
        {/* Step Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {PHASES.map((phase, idx) => {
            const isSelected = activePhaseIndex === idx;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => handleSelectPhase(idx)}
                className={`p-2.5 rounded-lg border text-left transition-all font-mono relative overflow-hidden group ${
                  isSelected
                    ? 'bg-gold/15 border-gold text-offwhite shadow-lg shadow-gold/10'
                    : 'bg-obsidian/60 border-white/10 text-concrete hover:border-white/25 hover:text-offwhite'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-phase-indicator"
                    className="absolute top-0 left-0 right-0 h-0.5 bg-gold"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold ${isSelected ? 'text-gold' : 'text-concrete'}`}>
                    0{idx + 1}
                  </span>
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-white/5 text-concrete font-medium">
                    {phase.depth}
                  </span>
                </div>
                <div className="text-xs font-bold uppercase truncate mt-1">
                  {language === 'bg' ? phase.layerBg : phase.layerEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Card for Active Phase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhase.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="p-3.5 rounded-xl bg-obsidian/70 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
          >
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-gold text-xs font-bold uppercase">
                  {language === 'bg' ? currentPhase.nameBg : currentPhase.nameEn}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                <span className="font-mono text-concrete text-[11px]">
                  {currentPhase.depth}
                </span>
              </div>
              <p className="text-concrete/90 leading-relaxed font-sans text-xs">
                {language === 'bg' ? currentPhase.descriptionBg : currentPhase.descriptionEn}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
              <div className="text-right font-mono text-[11px]">
                <span className="text-concrete block text-[9px] uppercase">
                  {language === 'bg' ? 'СТАНДАРТ' : 'SPECIFICATION'}
                </span>
                <span className="text-offwhite font-bold block">
                  БДС EN 13108
                </span>
              </div>
              <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <CheckCircle2 className="w-4 h-4 text-gold" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
