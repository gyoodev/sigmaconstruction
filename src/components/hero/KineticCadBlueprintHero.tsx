'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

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

  // Stages Dictionary for Road Construction, Excavation and Asphalting
  const stages = [
    {
      id: 1,
      code: 'PH-01',
      title: language === 'bg' ? '01 ТЕРЕН & МАСОВ ИЗКОП' : '01 SUBGRADE & EXCAVATION',
      sub: language === 'bg' ? 'Изкоп на земни маси • Геотекстил & Дренажни канавки' : 'Bulk Earthmoving • Geotextile & Ditches',
      nodes: 64,
      stress: '98.5% Proctor',
    },
    {
      id: 2,
      code: 'PH-02',
      title: language === 'bg' ? '02 ТРОШЕНОКАМЕННА ОСНОВА' : '02 AGGREGATE SUB-BASE',
      sub: language === 'bg' ? 'Фракция 0-63 mm • 3D GPS Лазерно грейдиране' : '0-63mm Crushed Stone • 3D Laser Grader',
      nodes: 128,
      stress: 'Ev2 > 120 MPa',
    },
    {
      id: 3,
      code: 'PH-03',
      title: language === 'bg' ? '03 БИНДЕР & БИТУМНА ОСНОВА' : '03 BINDER & BASE COURSE',
      sub: language === 'bg' ? 'Битумизиран трошен камък • Бордюри 18/35' : 'Bituminous Asphalt Base • Concrete Curbs',
      nodes: 196,
      stress: '4.20 MPa',
    },
    {
      id: 4,
      code: 'PH-04',
      title: language === 'bg' ? '04 ИЗНОСВАЩ АСФАЛТ & ВАЛИРАНЕ' : '04 WEARING ASPHALT & COMPACTION',
      sub: language === 'bg' ? 'Плътен асфалтобетон SMA 11 • Термопластична маркировка' : 'Dense Asphalt SMA 11 • Road Markings',
      nodes: 280,
      stress: '99.8% (LOD 400)',
    },
  ];

  // Sync external selected phase or auto-cycle
  useEffect(() => {
    if (selectedPhaseIndex !== undefined) {
      setActiveStage(selectedPhaseIndex);
      return;
    }
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev % 4) + 1);
    }, 5500);
    return () => clearInterval(interval);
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
  // Canvas2D Interactive Vector CAD Roadway Drafting Engine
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

      // 2. Animated Laser Scanner Sweep Plane (LiDAR cross-section survey)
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
      ctx.fillText(
        language === 'bg'
          ? `3D GPS ЛАЗЕРНА НИВЕЛАЦИЯ: ${(height - sweepY).toFixed(1)}MM`
          : `3D GPS LASER SCAN ELEVATION: ${(height - sweepY).toFixed(1)}MM`,
        width - 280,
        sweepY - 6
      );

      // 3. Central Isometric Roadway Infrastructure Model
      const originX = width * 0.62;
      const originY = height * 0.56;

      const iso = (ix: number, iy: number, iz: number) => {
        const angle = Math.PI / 6;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const sx = originX + (ix - iz) * cosA * 24;
        const sy = originY + (ix + iz) * sinA * 24 - iy * 24;
        return { x: sx, y: sy };
      };

      // Helper function to draw 3D box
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

        if (fillColor) {
          ctx.fillStyle = fillColor;
          // Top Face
          ctx.beginPath();
          ctx.moveTo(p5.x, p5.y);
          ctx.lineTo(p6.x, p6.y);
          ctx.lineTo(p7.x, p7.y);
          ctx.lineTo(p8.x, p8.y);
          ctx.closePath();
          ctx.fill();

          // Side Face
          ctx.beginPath();
          ctx.moveTo(p4.x, p4.y);
          ctx.lineTo(p8.x, p8.y);
          ctx.lineTo(p7.x, p7.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
        }

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();

        ctx.moveTo(p5.x, p5.y);
        ctx.lineTo(p6.x, p6.y);
        ctx.lineTo(p7.x, p7.y);
        ctx.lineTo(p8.x, p8.y);
        ctx.closePath();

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

      // --- PHASE 1: GEOLOGICAL SUBGRADE & BULK EXCAVATION PROFILE ---
      // Natural deep terrain foundation block
      drawIsoBox(-6.5, -2.5, -7, 13, 1.8, 14, dimColor, isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.02)');

      // Excavated roadbed subgrade (подравнено земно легло)
      drawIsoBox(-5.0, -0.7, -6.5, 10.0, 0.7, 13, goldColor, isLight ? 'rgba(158,119,40,0.1)' : 'rgba(200,169,107,0.1)');

      // Left & Right excavation side slope cuts (откоси)
      ctx.save();
      ctx.strokeStyle = dimColor;
      ctx.setLineDash([4, 4]);
      const sL1 = iso(-6.5, -0.7, -6.5);
      const sL2 = iso(-5.0, 0, -6.5);
      const sR1 = iso(6.5, -0.7, -6.5);
      const sR2 = iso(5.0, 0, -6.5);
      const sL1b = iso(-6.5, -0.7, 6.5);
      const sL2b = iso(-5.0, 0, 6.5);
      const sR1b = iso(6.5, -0.7, 6.5);
      const sR2b = iso(5.0, 0, 6.5);

      ctx.beginPath();
      ctx.moveTo(sL1.x, sL1.y);
      ctx.lineTo(sL2.x, sL2.y);
      ctx.moveTo(sR1.x, sR1.y);
      ctx.lineTo(sR2.x, sR2.y);
      ctx.moveTo(sL1b.x, sL1b.y);
      ctx.lineTo(sL2b.x, sL2b.y);
      ctx.moveTo(sR1b.x, sR1b.y);
      ctx.lineTo(sR2b.x, sR2b.y);
      ctx.stroke();
      ctx.restore();

      // Heavy Excavator Wireframe digging on the shoulder (Phase 1 machinery)
      const excBase = iso(-3.8, 0, -3.2);
      const excCab = iso(-3.8, 1.8, -3.2);
      const excBoomJoint = iso(-2.6, 2.6, -2.5);
      const excArmTip = iso(-1.2, 0.4 + Math.sin(time * 2) * 0.4, -1.8);
      const excBucket = iso(-0.6, Math.sin(time * 2) * 0.4 - 0.2, -1.5);

      ctx.save();
      ctx.strokeStyle = goldColor;
      ctx.lineWidth = 1.4;
      // Tracks
      drawIsoBox(-4.5, 0, -4.0, 1.4, 0.6, 2.0, goldColor, isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.08)');
      // Boom & Arm
      ctx.beginPath();
      ctx.moveTo(excCab.x, excCab.y);
      ctx.lineTo(excBoomJoint.x, excBoomJoint.y);
      ctx.lineTo(excArmTip.x, excArmTip.y);
      ctx.lineTo(excBucket.x, excBucket.y);
      ctx.stroke();

      // Bucket teeth
      ctx.fillStyle = goldColor;
      ctx.beginPath();
      ctx.arc(excBucket.x, excBucket.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // --- PHASE 2: CRUSHED STONE AGGREGATE SUB-BASE (0-63 MM) ---
      if (activeStage >= 2) {
        // Stabilized crushed stone base layer (трошенокаменна настилка)
        const stoneFill = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
        drawIsoBox(-4.6, 0, -6.2, 9.2, 0.8, 12.4, strokeColor, stoneFill);

        // Geotextile tension grid underneath
        ctx.save();
        ctx.strokeStyle = cyanColor;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([3, 3]);
        for (let gz = -6; gz <= 6; gz += 2) {
          const gStart = iso(-4.6, 0.05, gz);
          const gEnd = iso(4.6, 0.05, gz);
          ctx.beginPath();
          ctx.moveTo(gStart.x, gStart.y);
          ctx.lineTo(gEnd.x, gEnd.y);
          ctx.stroke();
        }
        ctx.restore();

        // Drainage ditch along lateral shoulder
        const d1 = iso(4.8, -0.4, -5.5);
        const d2 = iso(4.8, -0.4, 5.5);
        ctx.save();
        ctx.strokeStyle = cyanColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(d1.x, d1.y);
        ctx.lineTo(d2.x, d2.y);
        ctx.stroke();
        ctx.restore();
      }

      // --- PHASE 3: BITUMINOUS BINDER BASE COURSE & CURBS ---
      if (activeStage >= 3) {
        // Bituminous asphalt binder course
        const binderFill = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(20,20,20,0.45)';
        drawIsoBox(-4.2, 0.8, -6.0, 8.4, 0.6, 12.0, goldColor, binderFill);

        // Precast concrete curbs along left & right shoulders (бордюри 18/35)
        const curbColor = isLight ? '#444444' : '#E5E5DF';
        // Left Curb
        drawIsoBox(-4.3, 0.8, -5.9, 0.3, 0.45, 11.8, curbColor);
        // Right Curb
        drawIsoBox(4.0, 0.8, -5.9, 0.3, 0.45, 11.8, curbColor);

        // Storm drainage pipe trajectory underground
        ctx.save();
        ctx.strokeStyle = cyanColor;
        ctx.lineWidth = 2;
        const pipe1 = iso(3.2, -1.2, -6.0);
        const pipe2 = iso(3.2, -1.2, 6.0);
        ctx.beginPath();
        ctx.moveTo(pipe1.x, pipe1.y);
        ctx.lineTo(pipe2.x, pipe2.y);
        ctx.stroke();

        // Pulsing storm basin nodes
        [-4, 0, 4].forEach((pz, pi) => {
          const pt = iso(3.2, 0.8, pz);
          const pulse = (Math.sin(time * 3 + pi) * 0.5 + 0.5) * 4 + 2;
          ctx.beginPath();
          ctx.fillStyle = greenColor;
          ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // --- PHASE 4: WEARING ASPHALT COURSE (SMA 11), ROAD MARKINGS & COMPACTOR ---
      if (activeStage >= 4) {
        // Top wearing asphalt course (плътен износващ асфалт)
        const asphaltFill = isLight ? 'rgba(10,10,10,0.3)' : 'rgba(10,10,10,0.7)';
        drawIsoBox(-4.0, 1.4, -5.8, 8.0, 0.4, 11.6, goldColor, asphaltFill);

        // Road Surface Lane Markings (бяла & жълта маркировка)
        ctx.save();
        ctx.strokeStyle = isLight ? '#FFFFFF' : '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);

        // Center Dashed White Line
        const c1 = iso(0, 1.82, -5.5);
        const c2 = iso(0, 1.82, 5.5);
        ctx.beginPath();
        ctx.moveTo(c1.x, c1.y);
        ctx.lineTo(c2.x, c2.y);
        ctx.stroke();

        // Solid Shoulder Lines
        ctx.setLineDash([]);
        ctx.lineWidth = 1.5;
        const lLine1 = iso(-3.4, 1.82, -5.5);
        const lLine2 = iso(-3.4, 1.82, 5.5);
        const rLine1 = iso(3.4, 1.82, -5.5);
        const rLine2 = iso(3.4, 1.82, 5.5);
        ctx.beginPath();
        ctx.moveTo(lLine1.x, lLine1.y);
        ctx.lineTo(lLine2.x, lLine2.y);
        ctx.moveTo(rLine1.x, rLine1.y);
        ctx.lineTo(rLine2.x, rLine2.y);
        ctx.stroke();
        ctx.restore();

        // Heavy Road Roller / Compactor Wireframe (валяк в действие)
        const rollerZ = Math.sin(time * 1.2) * 2.8;
        const rollerBase = iso(1.6, 1.8, rollerZ);

        ctx.save();
        ctx.strokeStyle = goldColor;
        ctx.lineWidth = 1.6;
        // Main Roller Frame Box
        drawIsoBox(0.8, 1.8, rollerZ - 1.2, 1.6, 1.2, 2.4, goldColor, isLight ? 'rgba(158,119,40,0.2)' : 'rgba(200,169,107,0.2)');
        // Front Drum Cylinder indicator
        const drumPt = iso(1.6, 1.9, rollerZ + 1.2);
        ctx.beginPath();
        ctx.arc(drumPt.x, drumPt.y, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw Dimension Measurement Callouts & Road Cross-Section Annotations
      ctx.save();
      ctx.font = '10px monospace';
      ctx.fillStyle = goldColor;
      ctx.strokeStyle = goldColor;
      ctx.lineWidth = 0.8;

      // Road Cross-Section Width Dimension Line
      const pDim1 = iso(-4.0, 1.8, 6.2);
      const pDim2 = iso(4.0, 1.8, 6.2);
      ctx.beginPath();
      ctx.moveTo(pDim1.x, pDim1.y);
      ctx.lineTo(pDim2.x, pDim2.y);
      ctx.stroke();
      ctx.fillText(
        language === 'bg' ? 'ШИРИНА НА ПЛАТНОТО: 14.50 M' : 'ROADWAY WIDTH: 14.50 M',
        (pDim1.x + pDim2.x) / 2 - 50,
        (pDim1.y + pDim2.y) / 2 + 16
      );

      // Layer Thickness Elevation Callout
      const pElev1 = iso(4.6, 0, -5.8);
      const pElev2 = iso(4.6, activeStage >= 4 ? 1.8 : 0.8, -5.8);
      ctx.beginPath();
      ctx.moveTo(pElev1.x, pElev1.y);
      ctx.lineTo(pElev2.x, pElev2.y);
      ctx.stroke();
      ctx.fillText(
        language === 'bg'
          ? `ДЕБЕЛИНА НА ПАКЕТА: ${(activeStage * 12.5).toFixed(0)} СМ`
          : `PAVEMENT THICKNESS: ${(activeStage * 12.5).toFixed(0)} CM`,
        pElev2.x + 12,
        (pElev1.y + pElev2.y) / 2
      );

      // Slope callout
      ctx.fillText(language === 'bg' ? 'НАДЛЪЖЕН НАКЛОН: 2.5%' : 'CROSS-SLOPE: 2.5%', pDim1.x - 70, pDim1.y - 10);
      ctx.restore();

      // 5. Interactive Drafting Crosshair Cursor Following
      if (isHovered) {
        ctx.save();
        ctx.strokeStyle = goldColor;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([4, 4]);

        ctx.beginPath();
        ctx.moveTo(0, mouseCoord.y);
        ctx.lineTo(width, mouseCoord.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(mouseCoord.x, 0);
        ctx.lineTo(mouseCoord.x, height);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(mouseCoord.x, mouseCoord.y, 16, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = '10px monospace';
        ctx.fillStyle = goldColor;
        ctx.fillText(
          `X: ${mouseCoord.x.toFixed(1)}MM | Y: ${mouseCoord.y.toFixed(1)}MM`,
          mouseCoord.x + 22,
          mouseCoord.y - 10
        );
        ctx.fillText(
          language === 'bg' ? 'РЕЖИМ: 3D GPS ПЪТЕН КОНТРОЛ' : 'MODE: 3D GPS ROADWAY CAD',
          mouseCoord.x + 22,
          mouseCoord.y + 6
        );
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeStage, isHovered, mouseCoord, isLight, language]);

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
    </div>
  );
}
