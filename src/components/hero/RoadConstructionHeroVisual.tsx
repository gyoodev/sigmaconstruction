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
    nameBg: '01 / ВиК МРЕЖИ, ПОДЗЕМНА ИНФРАСТРУКТУРА & ЛЕГЛО',
    nameEn: '01 / W&S PIPELINES, UNDERGROUND & SUBGRADE',
    layerBg: 'ВиК & Земна основа',
    layerEn: 'W&S & Subgrade',
    depth: '80 — 180 cm',
    temp: '10+ bar проба',
    density: '98.5% Proctor',
    tolerance: '± 5.0 mm',
    machinery: 'CAT Багер & Заваряване на ПЕВП Водопровод',
    descriptionBg: 'Траншейни изкопи, полагане на общински и частни водопроводи (ПЕВП / HDPE), канализационни колектори, ревизионни шахти и уплътняване на земното легло.',
    descriptionEn: 'Trench excavation, municipal and private HDPE water mains, sewage collectors, inspection manholes, and subgrade compaction.',
    color: '#0EA5E9',
  },
  {
    id: 'subbase',
    nameBg: '02 / ТРОШЕНОКАМЕННА ОСНОВА 0-63',
    nameEn: '02 / AGGREGATE SUB-BASE 0-63',
    layerBg: 'Основа 0-63 мм',
    layerEn: 'Sub-base 0-63mm',
    depth: '25 — 35 cm',
    temp: '22°C (Околна)',
    density: '99.5% Proctor',
    tolerance: '± 3.0 mm',
    machinery: 'CAT 140M Грейдер 3D GPS',
    descriptionBg: 'Обратен насип над подземните ВиК комуникации и разстилане на фракциониран трошен камък 0-63 мм с 3D лазерно нивелиране.',
    descriptionEn: 'Backfilling over underground utilities and spreading 0-63mm crushed stone with Trimble 3D laser-guided motor graders.',
    color: '#B0BEC5',
  },
  {
    id: 'binder',
    nameBg: '03 / БИТУМИЗИРАН БИНДЕР & БОРДЮРИ',
    nameEn: '03 / BITUMINOUS BINDER & CURBS',
    layerBg: 'Биндер AC 22',
    layerEn: 'Binder AC 22',
    depth: '6 — 8 cm',
    temp: '155°C (Гореща смес)',
    density: '99.7% Proctor',
    tolerance: '± 2.0 mm',
    machinery: 'Vögele Super 2100 & Hamm HD+',
    descriptionBg: 'Полагане на свързващ асфалтов пласт с висока носимоспособност, нивелиране на чугунени капаци за ВиК шахти и монтаж на бордюри.',
    descriptionEn: 'Hot-mix asphalt binder placement, leveling ductile iron manhole covers, and mechanical curb installation.',
    color: '#546E7A',
  },
  {
    id: 'wearing',
    nameBg: '04 / ИЗНОСВАЩ АСФАЛТ & МАРКИРОВКА',
    nameEn: '04 / WEARING COURSE & MARKINGS',
    layerBg: 'Асфалт SMA 11',
    layerEn: 'Asphalt SMA 11',
    depth: '4 cm плътен пласт',
    temp: '162°C (Оптимална)',
    density: '99.9% Proctor',
    tolerance: '± 1.0 mm',
    machinery: 'Hamm Тандем Валяк & Маркировъчна машина',
    descriptionBg: 'Полагане на плътен сплитмастик SMA 11 за максимално сцепление и дълготрайност над изградената подземна и пътна инфраструктура.',
    descriptionEn: 'High-friction polymer-modified stone mastic asphalt SMA 11 with retroreflective thermoplastic road markings.',
    color: '#D4AF37',
  },
];

export function RoadConstructionHeroVisual({ onPhaseSelect }: RoadConstructionHeroVisualProps) {
  const { language } = useLanguage();
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0); // Start at 01 Subgrade & build up to 04 Finished Road
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(0);
  const isPlayingRef = useRef<boolean>(true);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Auto-cycle through road construction phases (01 -> 02 -> 03 -> 04 + Finished Product)
  useEffect(() => {
    if (!isPlaying) return;

    const interval = activePhaseIndex === 3 ? 7500 : 5200; // Extra time on Phase 04 to showcase the finished road
    const stepTime = 40;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += stepTime;
      const pct = Math.min(100, (elapsed / interval) * 100);
      progressRef.current = pct / 100;
      setProgress(pct);

      if (elapsed >= interval) {
        elapsed = 0;
        progressRef.current = 0;
        setProgress(0);
        setActivePhaseIndex((prev) => {
          const next = (prev + 1) % PHASES.length;
          onPhaseSelect?.(next);
          return next;
        });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPlaying, activePhaseIndex, onPhaseSelect]);

  const currentPhase = PHASES[activePhaseIndex];
  const isFinishedShowcase = activePhaseIndex === 3 && progress >= 55;

  // Dynamic 2.5D Layer-by-Layer Road Construction & Stratigraphy Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let tick = 0;
    let manualProgress = 0;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Deterministic pseudo-random helper for aggregate/soil speckles
    const pseudoRand = (seed: number) => {
      const x = Math.sin(seed * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };

    const render = () => {
      tick += 0.016;
      if (!isPlayingRef.current) {
        manualProgress = (manualProgress + 0.0035) % 1;
      }
      const rawPhaseP = isPlayingRef.current ? progressRef.current : manualProgress;

      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      // 1. Perspective Horizon & Night Road Ambience
      const horizonY = height * 0.25;
      const slabTopY = height - 44;
      const slabBottomY = height - 6;
      const slabHeight = slabBottomY - slabTopY;
      const roadLen = slabTopY - horizonY;
      const roadVanishingX = width * 0.5;

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#090B0E');
      skyGrad.addColorStop(1, '#12161E');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY);

      // Horizon ambient glow (intensifies on finished road)
      const glowIntensity = activePhaseIndex === 3 ? 0.32 : 0.18;
      const beaconGlow = ctx.createRadialGradient(
        roadVanishingX,
        horizonY,
        4,
        roadVanishingX,
        horizonY,
        width * 0.58
      );
      beaconGlow.addColorStop(0, `rgba(212, 175, 55, ${glowIntensity})`);
      beaconGlow.addColorStop(0.5, 'rgba(229, 169, 60, 0.05)');
      beaconGlow.addColorStop(1, 'rgba(11, 13, 17, 0)');
      ctx.fillStyle = beaconGlow;
      ctx.fillRect(0, 0, width, horizonY + 50);

      // 2. Surrounding Terrain & Earth Embankment Slopes
      ctx.fillStyle = '#14171E';
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Topographic contour lines on side embankments
      ctx.strokeStyle = activePhaseIndex === 0 ? 'rgba(212, 175, 55, 0.09)' : 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const yOffset = horizonY + 24 + i * 42;
        ctx.beginPath();
        ctx.moveTo(0, yOffset + Math.sin(tick + i) * 4);
        ctx.bezierCurveTo(
          width * 0.25,
          yOffset - 10,
          width * 0.75,
          yOffset + 10,
          width,
          yOffset - 4
        );
        ctx.stroke();
      }

      // 3. Trapezoidal Roadway Coordinate Helpers
      const roadTopWidth = 76;
      const roadBottomLeft = width * 0.06;
      const roadBottomRight = width * 0.94;
      const roadTopLeft = roadVanishingX - roadTopWidth / 2;
      const roadTopRight = roadVanishingX + roadTopWidth / 2;

      const getY = (t: number) => horizonY + roadLen * t;
      const getLeftX = (t: number) => roadTopLeft + (roadBottomLeft - roadTopLeft) * t;
      const getRightX = (t: number) => roadTopRight + (roadBottomRight - roadTopRight) * t;

      const fillRoadSegment = (
        tStart: number,
        tEnd: number,
        fillStyle: string | CanvasGradient,
        expandPx = 0
      ) => {
        if (tEnd <= tStart) return;
        const y1 = getY(tStart);
        const y2 = getY(tEnd);
        const l1 = getLeftX(tStart) - expandPx * (0.4 + 0.6 * tStart);
        const r1 = getRightX(tStart) + expandPx * (0.4 + 0.6 * tStart);
        const l2 = getLeftX(tEnd) - expandPx * (0.4 + 0.6 * tEnd);
        const r2 = getRightX(tEnd) + expandPx * (0.4 + 0.6 * tEnd);

        ctx.beginPath();
        ctx.moveTo(l1, y1);
        ctx.lineTo(r1, y1);
        ctx.lineTo(r2, y2);
        ctx.lineTo(l2, y2);
        ctx.closePath();
        ctx.fillStyle = fillStyle;
        ctx.fill();
      };

      // Excavated Trench Outer Shadow / Cut Slopes
      fillRoadSegment(0, 1, '#0C0E12', 26);

      // Raw Uncompacted Earth Bed (visible ahead of Step 01 compaction)
      const rawEarthGrad = ctx.createLinearGradient(0, horizonY, 0, slabTopY);
      rawEarthGrad.addColorStop(0, '#231912');
      rawEarthGrad.addColorStop(1, '#1A120D');
      fillRoadSegment(0, 1, rawEarthGrad, 10);

      // Helper for drawing a working machine / laser bar at normalized position t
      const drawWorkFrontBar = (
        t: number,
        barColor: string,
        glowColor: string,
        labelBg: string,
        showSteam = false,
        showLaser = true
      ) => {
        if (t <= 0.02 || t >= 0.99) return;
        const y = getY(t);
        const l = getLeftX(t) - 8;
        const r = getRightX(t) + 8;

        // Main screed / blade bar
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(l, y);
        ctx.lineTo(r, y);
        ctx.strokeStyle = barColor;
        ctx.lineWidth = 4;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.restore();

        // Heat shimmer / steam particles for hot asphalt phases
        if (showSteam) {
          for (let s = 0; s < 10; s++) {
            const steamX = l + ((r - l) / 11) * (s + 1);
            const steamOffset = (tick * 42 + s * 19) % 42;
            const steamAlpha = Math.max(0, 1 - steamOffset / 42);
            ctx.beginPath();
            ctx.arc(
              steamX + Math.sin(tick * 2.2 + s) * 4,
              y - steamOffset,
              2.2 + steamOffset * 0.08,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = `rgba(245, 180, 60, ${steamAlpha * 0.38})`;
            ctx.fill();
          }
        }

        // 3D GPS Laser Mast & Scanning Beam
        if (showLaser) {
          const laserX = l + (r - l) * (0.5 + Math.sin(tick * 1.8) * 0.38);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(laserX, y - 30);
          ctx.lineTo(laserX, y + 4);
          ctx.strokeStyle = '#00F0FF';
          ctx.lineWidth = 2;
          ctx.shadowColor = '#00F0FF';
          ctx.shadowBlur = 10;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(laserX, y - 30, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#00F0FF';
          ctx.fill();
          ctx.restore();
        }

        // Floating pill tag on the active working line
        const centerX = (l + r) / 2;
        ctx.font = 'bold 10px monospace';
        const textWidth = ctx.measureText(labelBg).width;
        const pillW = textWidth + 16;
        const pillH = 18;
        ctx.fillStyle = 'rgba(11, 13, 17, 0.88)';
        ctx.strokeStyle = barColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(centerX - pillW / 2, y - 26, pillW, pillH, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F5F5F0';
        ctx.textAlign = 'center';
        ctx.fillText(labelBg, centerX, y - 13);
        ctx.textAlign = 'left';
      };

      // ========================================================================
      // LAYER 01: ВиК UNDERGROUND INFRASTRUCTURE & SUBGRADE (Active in 0, Complete in 1,2,3)
      // ========================================================================
      const tLayer1 = activePhaseIndex === 0 ? Math.min(1, 0.14 + rawPhaseP * 0.86) : 1;
      const subgradeGrad = ctx.createLinearGradient(0, horizonY, 0, slabTopY);
      subgradeGrad.addColorStop(0, '#4E3829');
      subgradeGrad.addColorStop(1, '#38271C');
      fillRoadSegment(0, tLayer1, subgradeGrad, 8);

      // ------------------------------------------------------------------------
      // SIDE UNDERGROUND ВиК TRENCH CORRIDORS (Left: Water Main, Right: Sewer Collector)
      // Always visible alongside the road + prominent during Step 01
      // ------------------------------------------------------------------------
      const sidePipeAlpha = activePhaseIndex === 0 ? 0.95 : 0.65;

      // Left Side Excavated Utility Trench (Водопровод ПЕВП Ø315)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(getLeftX(0.02) - 8, getY(0.02));
      ctx.lineTo(getLeftX(0.02) - 2, getY(0.02));
      ctx.lineTo(getLeftX(tLayer1) - 5, getY(tLayer1));
      ctx.lineTo(getLeftX(tLayer1) - 22, getY(tLayer1));
      ctx.closePath();
      ctx.fillStyle = 'rgba(8, 22, 34, 0.82)';
      ctx.fill();

      // Right Side Excavated Utility Trench (Канализация SN8 Ø400)
      ctx.beginPath();
      ctx.moveTo(getRightX(0.02) + 2, getY(0.02));
      ctx.lineTo(getRightX(0.02) + 8, getY(0.02));
      ctx.lineTo(getRightX(tLayer1) + 22, getY(tLayer1));
      ctx.lineTo(getRightX(tLayer1) + 5, getY(tLayer1));
      ctx.closePath();
      ctx.fillStyle = 'rgba(28, 18, 10, 0.82)';
      ctx.fill();

      // Left Main Pressurized Water Pipeline (ПЕВП / HDPE Ø315 - Glowing Cyan)
      const leftPipeStartX = getLeftX(0.02) - 5;
      const leftPipeStartY = getY(0.02);
      const leftPipeEndX = getLeftX(tLayer1) - 13 * tLayer1;
      const leftPipeEndY = getY(tLayer1);

      ctx.beginPath();
      ctx.moveTo(leftPipeStartX, leftPipeStartY);
      ctx.lineTo(leftPipeEndX, leftPipeEndY);
      ctx.strokeStyle = `rgba(14, 165, 233, ${sidePipeAlpha})`;
      ctx.lineWidth = 4;
      ctx.shadowColor = '#00F0FF';
      ctx.shadowBlur = activePhaseIndex === 0 ? 12 : 6;
      ctx.stroke();

      // Right Gravity Sewage Collector (PP/PVC SN8 Ø400 - Glowing Amber)
      const rightPipeStartX = getRightX(0.02) + 5;
      const rightPipeStartY = getY(0.02);
      const rightPipeEndX = getRightX(tLayer1) + 13 * tLayer1;
      const rightPipeEndY = getY(tLayer1);

      ctx.beginPath();
      ctx.moveTo(rightPipeStartX, rightPipeStartY);
      ctx.lineTo(rightPipeEndX, rightPipeEndY);
      ctx.strokeStyle = `rgba(245, 158, 11, ${sidePipeAlpha})`;
      ctx.lineWidth = 4.5;
      ctx.shadowColor = '#F59E0B';
      ctx.shadowBlur = activePhaseIndex === 0 ? 10 : 5;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Animated Water & Sewage Flow Pulses + Lateral Branches along Side Trenches
      const numNodes = 6;
      for (let n = 1; n <= numNodes; n++) {
        const nt = (n / (numNodes + 0.5)) * tLayer1;
        if (nt < 0.08) continue;
        const ny = getY(nt);
        const lPipeX = getLeftX(nt) - 13 * nt;
        const rPipeX = getRightX(nt) + 13 * nt;

        // Lateral service branch connections (Сградни ВиК отклонения) going outward
        const branchLen = 8 + nt * 18;
        ctx.strokeStyle = `rgba(56, 189, 248, ${sidePipeAlpha * 0.75})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(lPipeX, ny);
        ctx.lineTo(lPipeX - branchLen, ny);
        ctx.stroke();

        // Electrofusion weld ring / valve node on Left Water Pipe
        ctx.fillStyle = '#E0F2FE';
        ctx.beginPath();
        ctx.arc(lPipeX, ny, 2 + nt * 2, 0, Math.PI * 2);
        ctx.fill();

        // Inspection Manhole (Ревизионна шахта) on Right Sewer Collector
        ctx.fillStyle = '#1E232B';
        ctx.strokeStyle = `rgba(245, 158, 11, ${sidePipeAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rPipeX, ny, 3 + nt * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Animated Flowing Water Droplets / Pressure Pulses along Left & Right Side Pipes
      const flowCount = 7;
      for (let f = 0; f < flowCount; f++) {
        const flowT = ((tick * 0.48 + f / flowCount) % 1) * tLayer1;
        if (flowT < 0.04) continue;
        const fy = getY(flowT);
        const lx = getLeftX(flowT) - 13 * flowT;
        const rx = getRightX(flowT) + 13 * flowT;

        // Cyan pressurized water pulse (Left)
        ctx.fillStyle = '#00F0FF';
        ctx.shadowColor = '#00F0FF';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(lx, fy, 2 + flowT * 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Amber collector flow pulse (Right)
        ctx.fillStyle = '#FBBF24';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(rx, fy, 2 + flowT * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // ------------------------------------------------------------------------
      // UNDER-ROAD ВиК NETWORK (Directly inside Layer 01 before Layer 02 covers it)
      // ------------------------------------------------------------------------
      if (activePhaseIndex === 0 || activePhaseIndex === 1) {
        const underAlpha = activePhaseIndex === 0 ? 0.92 : 0.35;
        ctx.save();

        // Geotextile stabilization mesh on Layer 01
        const meshRows = 10;
        ctx.strokeStyle = `rgba(212, 175, 55, ${underAlpha * 0.18})`;
        ctx.lineWidth = 1;
        for (let r = 1; r <= meshRows; r++) {
          const rt = (r / meshRows) * tLayer1;
          const ry = getY(rt);
          ctx.beginPath();
          ctx.moveTo(getLeftX(rt), ry);
          ctx.lineTo(getRightX(rt), ry);
          ctx.stroke();
        }

        // Sub-road Municipal Water Trunk Line (Left-Center of Roadbed)
        const getSubWaterX = (t: number) =>
          getLeftX(t) + (getRightX(t) - getLeftX(t)) * 0.32;
        // Sub-road Main Sewage Collector (Right-Center of Roadbed)
        const getSubSewerX = (t: number) =>
          getLeftX(t) + (getRightX(t) - getLeftX(t)) * 0.68;

        // Trench bedding strips under roadbed pipes
        ctx.strokeStyle = `rgba(14, 165, 233, ${underAlpha * 0.25})`;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(getSubWaterX(0.02), getY(0.02));
        ctx.lineTo(getSubWaterX(tLayer1), getY(tLayer1));
        ctx.stroke();

        ctx.strokeStyle = `rgba(245, 158, 11, ${underAlpha * 0.22})`;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(getSubSewerX(0.02), getY(0.02));
        ctx.lineTo(getSubSewerX(tLayer1), getY(tLayer1));
        ctx.stroke();

        // Main Under-Road HDPE Water Pipe (Cyan)
        ctx.strokeStyle = `rgba(56, 189, 248, ${underAlpha})`;
        ctx.lineWidth = 3.5;
        ctx.shadowColor = '#00F0FF';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(getSubWaterX(0.02), getY(0.02));
        ctx.lineTo(getSubWaterX(tLayer1), getY(tLayer1));
        ctx.stroke();

        // Main Under-Road Sewer Collector Pipe (Amber)
        ctx.strokeStyle = `rgba(245, 158, 11, ${underAlpha})`;
        ctx.lineWidth = 4;
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(getSubSewerX(0.02), getY(0.02));
        ctx.lineTo(getSubSewerX(tLayer1), getY(tLayer1));
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Cross-road lateral branches & underground inspection chambers on Layer 01
        for (let c = 1; c <= 4; c++) {
          const ct = (c / 4.5) * tLayer1;
          if (ct < 0.1) continue;
          const cy = getY(ct);
          const wx = getSubWaterX(ct);
          const sx = getSubSewerX(ct);

          // Cross-connection to side trenches
          ctx.strokeStyle = `rgba(56, 189, 248, ${underAlpha * 0.7})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(getLeftX(ct) - 13 * ct, cy);
          ctx.lineTo(wx, cy);
          ctx.stroke();

          ctx.strokeStyle = `rgba(245, 158, 11, ${underAlpha * 0.7})`;
          ctx.beginPath();
          ctx.moveTo(sx, cy);
          ctx.lineTo(getRightX(ct) + 13 * ct, cy);
          ctx.stroke();

          // Valve / Manhole rings
          ctx.fillStyle = '#0EA5E9';
          ctx.beginPath();
          ctx.arc(wx, cy, 2.5 + ct * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#1E232B';
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(sx, cy, 3 + ct * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Animated flow pulses inside the under-road Layer 01 pipes
        if (activePhaseIndex === 0) {
          for (let p = 0; p < 6; p++) {
            const pt = ((tick * 0.55 + p / 6) % 1) * tLayer1;
            if (pt < 0.05) continue;
            const py = getY(pt);
            ctx.fillStyle = '#E0F2FE';
            ctx.beginPath();
            ctx.arc(getSubWaterX(pt), py, 2.2 + pt * 1.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FDE68A';
            ctx.beginPath();
            ctx.arc(getSubSewerX(pt), py, 2.2 + pt * 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      // Floating Technical Callout Badges for Side Underground ВиК Pipes
      if (width > 340) {
        const badgeY = getY(0.58);
        const leftBadgeX = Math.max(8, getLeftX(0.58) - 14);
        const rightBadgeX = Math.min(width - 8, getRightX(0.58) + 14);

        ctx.save();
        ctx.font = 'bold 8.5px monospace';

        // Left Badge: ВОДОПРОВОД ПЕВП
        const lText = language === 'bg' ? 'ВиК ПЕВП Ø315' : 'HDPE WATER Ø315';
        const lTw = ctx.measureText(lText).width + 10;
        ctx.fillStyle = 'rgba(8, 22, 34, 0.9)';
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(leftBadgeX, badgeY - 18, lTw, 15, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38BDF8';
        ctx.fillText(lText, leftBadgeX + 5, badgeY - 7.5);

        // Right Badge: КАНАЛИЗАЦИЯ
        const rText = language === 'bg' ? 'КАНАЛИЗАЦИЯ Ø400' : 'SEWER SN8 Ø400';
        const rTw = ctx.measureText(rText).width + 10;
        ctx.fillStyle = 'rgba(28, 18, 10, 0.9)';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
        ctx.beginPath();
        ctx.roundRect(rightBadgeX - rTw, badgeY - 18, rTw, 15, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FBBF24';
        ctx.fillText(rText, rightBadgeX - rTw + 5, badgeY - 7.5);
        ctx.restore();
      }

      if (activePhaseIndex === 0) {
        drawWorkFrontBar(
          tLayer1,
          '#0EA5E9',
          '#00F0FF',
          language === 'bg'
            ? '01 ВиК ВОДОПРОВОД, КАНАЛИЗАЦИЯ & ЛЕГЛО'
            : '01 W&S PIPELINES & SUBGRADE',
          false,
          true
        );
      }

      // ========================================================================
      // LAYER 02: CRUSHED STONE AGGREGATE 0-63 MM (Active in 1, Complete in 2,3)
      // ========================================================================
      const tLayer2 =
        activePhaseIndex < 1 ? 0 : activePhaseIndex === 1 ? Math.min(1, 0.1 + rawPhaseP * 0.9) : 1;

      if (tLayer2 > 0) {
        const subbaseGrad = ctx.createLinearGradient(0, horizonY, 0, slabTopY);
        subbaseGrad.addColorStop(0, '#5A6575');
        subbaseGrad.addColorStop(1, '#3E4754');
        fillRoadSegment(0, tLayer2, subbaseGrad, 4);

        // Crushed Stone 0-63mm Aggregate Granular Texture
        if (activePhaseIndex === 1 || activePhaseIndex === 2) {
          for (let p = 0; p < 85; p++) {
            const pt = pseudoRand(p * 3.1) * tLayer2;
            const pxRatio = pseudoRand(p * 7.7);
            const py = getY(pt);
            const lx = getLeftX(pt);
            const rx = getRightX(pt);
            const px = lx + (rx - lx) * (0.06 + pxRatio * 0.88);
            const sz = 1.2 + pt * 2.2;
            ctx.fillStyle = p % 2 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(20,24,30,0.35)';
            ctx.fillRect(px, py, sz, sz * 0.7);
          }
        }

        if (activePhaseIndex === 1) {
          drawWorkFrontBar(
            tLayer2,
            '#38BDF8',
            '#00F0FF',
            language === 'bg' ? '02 3D ГРЕЙДИРАНЕ НА ТРОШЕН КАМЪК 0-63' : '02 3D GRADING 0-63MM BASE',
            false,
            true
          );
        }
      }

      // ========================================================================
      // LAYER 03: BITUMINOUS BINDER AC 22 & CURBS (Active in 2, Complete in 3)
      // ========================================================================
      const tLayer3 =
        activePhaseIndex < 2 ? 0 : activePhaseIndex === 2 ? Math.min(1, 0.1 + rawPhaseP * 0.9) : 1;

      if (tLayer3 > 0) {
        // Concrete Road Curbs (Бордюри) along left and right edges
        ctx.beginPath();
        ctx.moveTo(roadTopLeft - 6, horizonY);
        ctx.lineTo(roadTopLeft, horizonY);
        ctx.lineTo(getLeftX(tLayer3), getY(tLayer3));
        ctx.lineTo(getLeftX(tLayer3) - 10, getY(tLayer3));
        ctx.closePath();
        ctx.fillStyle = '#646E80';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(roadTopRight, horizonY);
        ctx.lineTo(roadTopRight + 6, horizonY);
        ctx.lineTo(getRightX(tLayer3) + 10, getY(tLayer3));
        ctx.lineTo(getRightX(tLayer3), getY(tLayer3));
        ctx.closePath();
        ctx.fillStyle = '#4B5363';
        ctx.fill();

        // Coarse AC 22 Bituminous Binder Mat
        const binderGrad = ctx.createLinearGradient(0, horizonY, 0, slabTopY);
        binderGrad.addColorStop(0, '#282E38');
        binderGrad.addColorStop(1, '#1E232B');
        fillRoadSegment(0, tLayer3, binderGrad, 0);

        if (activePhaseIndex === 2) {
          drawWorkFrontBar(
            tLayer3,
            '#F59E0B',
            '#F59E0B',
            language === 'bg' ? '03 БИТУМИЗИРАН БИНДЕР AC 22 (155°C)' : '03 BINDER COURSE AC 22 (155°C)',
            true,
            true
          );
        }
      }

      // ========================================================================
      // LAYER 04: WEARING COURSE SMA 11 + MARKINGS + FINISHED PRODUCT SHOWCASE
      // ========================================================================
      if (activePhaseIndex === 3) {
        // First 55% of Phase 04 lays the SMA 11 wearing course; remaining 45% showcases the finished road
        const wearingP = Math.min(1, rawPhaseP / 0.55);
        const isCompletedRoad = rawPhaseP >= 0.55;
        const tLayer4 = isCompletedRoad ? 1 : Math.min(1, 0.12 + wearingP * 0.88);

        // Dense Polymer-Modified SMA 11 Wearing Course (Deep Rich Obsidian Asphalt)
        const wearingGrad = ctx.createLinearGradient(0, horizonY, 0, slabTopY);
        wearingGrad.addColorStop(0, '#161920');
        wearingGrad.addColorStop(0.5, '#101218');
        wearingGrad.addColorStop(1, '#0B0D11');
        fillRoadSegment(0, tLayer4, wearingGrad, 0);

        // Outer Solid White Reflective Highway Edge Lines
        const edgeEndT = tLayer4;
        if (edgeEndT > 0.05) {
          const yStart = getY(0.03);
          const yEnd = getY(edgeEndT);

          ctx.save();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
          ctx.lineWidth = 2.5;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
          ctx.shadowBlur = 4;

          // Left solid line
          ctx.beginPath();
          ctx.moveTo(getLeftX(0.03) + 3, yStart);
          ctx.lineTo(getLeftX(edgeEndT) + 10 * edgeEndT, yEnd);
          ctx.stroke();

          // Right solid line
          ctx.beginPath();
          ctx.moveTo(getRightX(0.03) - 3, yStart);
          ctx.lineTo(getRightX(edgeEndT) - 10 * edgeEndT, yEnd);
          ctx.stroke();
          ctx.restore();
        }

        // Center Dashed Reflective Thermoplastic Markings
        const laneMove = isCompletedRoad ? (tick * 2.2) % 1 : 0;
        const numDashes = 12;
        for (let i = 0; i < numDashes; i++) {
          const t1 = (i + laneMove) / numDashes;
          const t2 = (i + laneMove + 0.45) / numDashes;
          if (t1 < 0.02 || t1 >= tLayer4) continue;

          const clampedT2 = Math.min(tLayer4, t2);
          const y1 = getY(t1);
          const y2 = getY(clampedT2);
          const cx1 = (getLeftX(t1) + getRightX(t1)) / 2;
          const cx2 = (getLeftX(clampedT2) + getRightX(clampedT2)) / 2;
          const dashW = 1.8 + t1 * 5.5;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx1 - dashW / 2, y1);
          ctx.lineTo(cx1 + dashW / 2, y1);
          ctx.lineTo(cx2 + dashW / 2, y2);
          ctx.lineTo(cx2 - dashW / 2, y2);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.shadowColor = '#FFFFFF';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.restore();
        }

        // Roadside Amber LED Cat's-Eye Reflectors along curbs
        const numStuds = 8;
        for (let s = 1; s <= numStuds; s++) {
          const st = (s / numStuds) * tLayer4;
          if (st < 0.08) continue;
          const sy = getY(st);
          const lx = getLeftX(st) - 4 * st;
          const rx = getRightX(st) + 4 * st;

          ctx.save();
          ctx.fillStyle = '#D4AF37';
          ctx.shadowColor = '#D4AF37';
          ctx.shadowBlur = isCompletedRoad ? 10 : 5;
          ctx.beginPath();
          ctx.arc(lx, sy, 1.5 + st * 1.5, 0, Math.PI * 2);
          ctx.arc(rx, sy, 1.5 + st * 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (!isCompletedRoad) {
          drawWorkFrontBar(
            tLayer4,
            '#D4AF37',
            '#D4AF37',
            language === 'bg' ? '04 ПОЛАГАНЕ НА SMA 11 & МАРКИРОВКА' : '04 PAVING SMA 11 & MARKINGS',
            true,
            false
          );
        } else {
          // FINISHED PRODUCT SHOWCASE BANNER ON CANVAS
          const bannerText =
            language === 'bg'
              ? '✓ ЗАВЪРШЕН ОБЕКТ (ВиК + ПЪТНО ПЛАТНО) — 100% ГОТОВ'
              : '✓ COMPLETED W&S + ROADWAY — 100% READY';
          ctx.font = 'bold 10px monospace';
          const tw = ctx.measureText(bannerText).width;
          const bw = tw + 24;
          const bh = 22;
          const bx = roadVanishingX - bw / 2;
          const by = horizonY + 14;

          ctx.save();
          ctx.fillStyle = 'rgba(11, 13, 17, 0.9)';
          ctx.strokeStyle = '#D4AF37';
          ctx.lineWidth = 1.5;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.35)';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, bh, 11);
          ctx.fill();
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.fillStyle = '#D4AF37';
          ctx.textAlign = 'center';
          ctx.fillText(bannerText, roadVanishingX, by + 14.5);
          ctx.textAlign = 'left';
          ctx.restore();
        }
      }

      // ========================================================================
      // 9. Front Stratigraphy Section Cut (Progressive 4-Layer Cross-Section + ВиК Pipes)
      // ========================================================================
      const strataLayers = [
        { phaseIdx: 3, color: '#1B1E24', hRatio: 0.20, label: '04 SMA 11 (4 CM)' },
        { phaseIdx: 2, color: '#323946', hRatio: 0.23, label: '03 AC 22 БИНДЕР (6 CM)' },
        { phaseIdx: 1, color: '#4E5766', hRatio: 0.27, label: '02 ТРОШЕН КАМЪК 0-63 (25 CM)' },
        { phaseIdx: 0, color: '#3A2A1E', hRatio: 0.30, label: '01 ВиК МРЕЖА & ЗЕМНО ЛЕГЛО (80-180 CM)' },
      ];

      let currentStratY = slabTopY;
      const slabX = roadBottomLeft - 10;
      const slabW = roadBottomRight - roadBottomLeft + 20;

      strataLayers.forEach((layer) => {
        const layerH = slabHeight * layer.hRatio;
        const isBuilt = layer.phaseIdx <= activePhaseIndex;
        const isCurrent = layer.phaseIdx === activePhaseIndex;
        const isAllFinished = activePhaseIndex === 3 && rawPhaseP >= 0.55;

        ctx.beginPath();
        ctx.rect(slabX, currentStratY, slabW, layerH);

        if (isCurrent && !isAllFinished) {
          ctx.fillStyle = layer.phaseIdx === 0 ? '#164E63' : '#D4AF37';
          ctx.fill();
        } else if (isBuilt) {
          ctx.fillStyle = layer.color;
          ctx.fill();
        } else {
          // Unbuilt future layer shown as subtle dark blueprint slot
          ctx.fillStyle = 'rgba(15, 18, 23, 0.55)';
          ctx.fill();
        }

        ctx.strokeStyle = isAllFinished
          ? 'rgba(212, 175, 55, 0.55)'
          : 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = 'bold 8.5px monospace';
        ctx.fillStyle =
          isCurrent && !isAllFinished && layer.phaseIdx !== 0
            ? '#0B0D11'
            : isBuilt
            ? 'rgba(255, 255, 255, 0.92)'
            : 'rgba(255, 255, 255, 0.25)';
        ctx.fillText(layer.label, slabX + 12, currentStratY + layerH * 0.76);

        // Draw Circular Cross-Sections of Underground ВиК Pipes inside Layer 01
        if (layer.phaseIdx === 0) {
          const pipeCy = currentStratY + layerH * 0.5;
          const pipeR = Math.max(3.5, layerH * 0.36);
          const waterPipeX = slabX + slabW * 0.68;
          const sewerPipeX = slabX + slabW * 0.86;

          // Water Pipe Cross-Section (Ø315 ПЕВП - Cyan)
          ctx.save();
          ctx.fillStyle = '#082F49';
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(waterPipeX, pipeCy, pipeR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#00F0FF';
          ctx.beginPath();
          ctx.arc(waterPipeX, pipeCy, pipeR * 0.55, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = 'bold 7.5px monospace';
          ctx.fillStyle = '#7DD3FC';
          ctx.fillText('Ø315 ВиК', waterPipeX + pipeR + 4, pipeCy + 2.5);

          // Sewer Collector Cross-Section (Ø400 SN8 - Amber)
          ctx.fillStyle = '#291809';
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(sewerPipeX, pipeCy, pipeR * 1.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.arc(sewerPipeX, pipeCy + 0.8, pipeR * 0.55, 0, Math.PI);
          ctx.fill();

          ctx.fillStyle = '#FCD34D';
          ctx.fillText('Ø400 КАНАЛ', sewerPipeX + pipeR + 4, pipeCy + 2.5);
          ctx.restore();
        }

        currentStratY += layerH;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activePhaseIndex, language]);

  const handleSelectPhase = (idx: number) => {
    setActivePhaseIndex(idx);
    setIsPlaying(false); // Pause auto-rotation when user clicks
    progressRef.current = 0;
    setProgress(0);
    onPhaseSelect?.(idx);
  };

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-b from-charcoal/90 via-obsidian/95 to-obsidian border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl flex flex-col justify-between select-none">
      {/* Top Header & Telemetry Status Bar */}
      <div className="relative z-10 px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-obsidian/70 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="font-mono text-xs tracking-wider text-offwhite uppercase font-bold">
            {language === 'bg' ? 'СИМУЛАЦИЯ: ВиК & ПЪТНО ПЛАТНО' : 'W&S & ROADWAY SIMULATION'}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-concrete tracking-widest uppercase">
            / {language === 'bg' ? '3D СТРАТИГРАФИЯ' : '3D STRATIGRAPHY'}
          </span>
        </div>

        {/* Play/Pause Controller */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1 rounded-full border font-mono text-[11px] flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-gold/15 text-gold border-gold/40 shadow-sm'
                : 'bg-white/5 text-concrete border-white/10 hover:text-offwhite'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 text-gold" />
                <span>{language === 'bg' ? 'АВТОМАТИЧНО' : 'AUTO'}</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>{language === 'bg' ? 'ПАУЗА' : 'PAUSED'}</span>
              </>
            )}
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
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-gold/10 to-transparent pointer-events-none" />

        {/* Clean, Non-Intrusive Floating Telemetry Badge */}
        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          <motion.div
            key={currentPhase.id}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1.5 bg-obsidian/80 border border-white/10 backdrop-blur-md rounded-full shadow-lg font-mono text-[11px] text-concrete flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-offwhite font-bold">{currentPhase.density}</span>
            <span className="text-white/20">•</span>
            <span className="text-gold">{currentPhase.temp.split(' ')[0]}</span>
            <span className="text-white/20">•</span>
            <span className="text-cyan-400">{currentPhase.tolerance}</span>
          </motion.div>
        </div>
      </div>

      {/* Auto-cycle Progress Line */}
      <div className="relative w-full h-0.5 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold"
          style={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      {/* Simplified 4-Phase Stepper Strip */}
      <div className="p-4 sm:p-5 bg-charcoal/60 border-t border-white/10 space-y-3.5">
        {/* Step Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {PHASES.map((phase, idx) => {
            const isSelected = activePhaseIndex === idx;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => handleSelectPhase(idx)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-all font-mono relative group ${
                  isSelected
                    ? 'bg-gold/15 border-gold text-offwhite shadow-md shadow-gold/5'
                    : 'bg-obsidian/50 border-white/10 text-concrete hover:border-white/20 hover:text-offwhite'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`font-bold ${isSelected ? 'text-gold' : 'text-concrete'}`}>
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] text-concrete/80 font-mono">
                    {phase.depth}
                  </span>
                </div>
                <div className="text-xs font-semibold uppercase truncate mt-1">
                  {language === 'bg' ? phase.layerBg : phase.layerEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Card for Active Phase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPhase.id}-${isFinishedShowcase ? 'done' : 'work'}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-colors ${
              isFinishedShowcase
                ? 'bg-gold/10 border-gold/40'
                : 'bg-obsidian/60 border-white/10'
            }`}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-gold text-xs font-bold uppercase">
                  {isFinishedShowcase
                    ? language === 'bg'
                      ? '✓ КРАЕН ПРОДУКТ / ПОДЗЕМНА ВиК МРЕЖА & 4-СЛОЙНО ПЪТНО ПЛАТНО'
                      : '✓ FINISHED PRODUCT / UNDERGROUND W&S & 4-LAYER ROADWAY'
                    : language === 'bg'
                    ? currentPhase.nameBg
                    : currentPhase.nameEn}
                </span>
                <span className="text-concrete/40">•</span>
                <span className="font-mono text-concrete text-[11px]">
                  {isFinishedShowcase
                    ? language === 'bg'
                      ? 'Изпитана ВиК мрежа & 100% Асфалтиране'
                      : 'Tested W&S Network & 100% Paved'
                    : currentPhase.machinery}
                </span>
              </div>
              <p className="text-concrete/90 leading-relaxed font-sans text-xs max-w-2xl">
                {isFinishedShowcase
                  ? language === 'bg'
                    ? 'Пълна конструктивна готовност: изградени и изпитани подземни водопроводи (ПЕВП) и канализация в Земното легло (01), 3D нивелирана основа 0-63 мм (02), битумизиран биндер AC 22 (03) и плътен асфалт SMA 11 (04).'
                    : 'Complete structural readiness: tested underground HDPE water mains and sewage collectors in Subgrade (01), 3D-graded 0-63mm base (02), AC 22 binder (03), and SMA 11 wearing course (04).'
                  : language === 'bg'
                  ? currentPhase.descriptionBg
                  : currentPhase.descriptionEn}
              </p>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0 text-concrete font-mono text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
              <span>БДС EN 12201 / 13108</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
