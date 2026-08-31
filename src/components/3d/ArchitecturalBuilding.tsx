'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';

interface ArchitecturalBuildingProps {
  scrollProgress: number; // 0 to 1
  mousePos: { x: number; y: number };
}

export function ArchitecturalBuilding({ scrollProgress, mousePos }: ArchitecturalBuildingProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const rootGroupRef = useRef<THREE.Group>(null);
  const craneJibRef = useRef<THREE.Group>(null);
  const craneHoistRef = useRef<THREE.Group>(null);
  const scanPlaneRef = useRef<THREE.Mesh>(null);
  const blueprintParticlesRef = useRef<THREE.Points>(null);

  // Smoothly interpolated progress reference for 60fps buttery smooth morphing
  const progressRef = useRef<number>(scrollProgress);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreWireRef = useRef<THREE.Mesh>(null);
  const columnsGroupRef = useRef<THREE.Group>(null);
  const slabsGroupRef = useRef<THREE.Group>(null);
  const wallsGroupRef = useRef<THREE.Group>(null);
  const detailsGroupRef = useRef<THREE.Group>(null);
  const lightsGroupRef = useRef<THREE.Group>(null);

  // Particles for holographic blueprint nodes / construction dust
  const particleCount = 70;
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8.5;
      positions[i * 3 + 1] = Math.random() * 6 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8.5;
    }
    return positions;
  }, []);

  // Frame animations & Smooth Interpolation
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    // Smoothly damp the internal progress toward the target scrollProgress
    progressRef.current = THREE.MathUtils.damp(progressRef.current, scrollProgress, 5.0, delta);
    const p = Math.min(1, Math.max(0, progressRef.current));

    // Calculate phase factors dynamically
    const blueprintOpacity = Math.max(0.12, 1 - p * 1.35);
    const structPhase = Math.min(1, Math.max(0, (p - 0.08) * 2.8));
    const envelopePhase = Math.min(1, Math.max(0, (p - 0.35) * 2.8));
    const completePhase = Math.min(1, Math.max(0, (p - 0.62) * 2.8));

    // 1. Smooth root rotation based on mouse parallax and subtle idle pan
    if (rootGroupRef.current) {
      const targetRotY = mousePos.x * 0.35 + time * 0.035;
      const targetRotX = mousePos.y * 0.18 - 0.12;
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(rootGroupRef.current.rotation.y, targetRotY, 3.5, delta);
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(rootGroupRef.current.rotation.x, targetRotX, 3.5, delta);
      rootGroupRef.current.position.y = Math.sin(time * 0.7) * 0.05 - 0.3;
    }

    // 2. Crane dynamic animation (Jib swings gently, hoist moves up & down)
    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = Math.sin(time * 0.45) * 0.45 + 0.3;
    }
    if (craneHoistRef.current) {
      craneHoistRef.current.position.y = Math.sin(time * 0.65) * 0.35 - 0.2;
    }

    // 3. Laser BIM scanner plane sweeps vertically through the building
    if (scanPlaneRef.current) {
      scanPlaneRef.current.position.y = Math.sin(time * 1.2) * 2.4 + 0.5;
      const scanMat = scanPlaneRef.current.material as THREE.MeshBasicMaterial;
      if (scanMat) {
        scanMat.opacity = (0.18 + Math.sin(time * 2.5) * 0.08) * (1 - completePhase * 0.7);
      }
    }

    // 4. Structural Core growth animation
    if (coreRef.current) {
      const coreScaleY = Math.max(0.01, structPhase);
      coreRef.current.scale.set(1, coreScaleY, 1);
      coreRef.current.position.y = -2.0 + 2.2 * coreScaleY;
    }
    if (coreWireRef.current) {
      const coreMat = coreWireRef.current.material as THREE.MeshBasicMaterial;
      if (coreMat) coreMat.opacity = blueprintOpacity * 0.9;
    }

    // 5. Columns growth
    if (columnsGroupRef.current) {
      const colScaleY = Math.max(0.01, structPhase);
      columnsGroupRef.current.scale.set(1, colScaleY, 1);
      columnsGroupRef.current.position.y = -2.0 + 2.0 * (1 - colScaleY);
    }

    // 6. Floor Slabs & Glass Envelope
    if (slabsGroupRef.current) {
      slabsGroupRef.current.position.y = THREE.MathUtils.lerp(-0.3, 0, envelopePhase);
    }

    // 7. Interior Lighting Intensity
    if (lightsGroupRef.current) {
      lightsGroupRef.current.children.forEach((child) => {
        if (child instanceof THREE.PointLight) {
          child.intensity = (child.userData.baseIntensity || 1.8) * completePhase;
        }
      });
    }

    // 8. Floating blueprint dust particles
    if (blueprintParticlesRef.current) {
      blueprintParticlesRef.current.rotation.y = time * 0.02;
    }
  });

  const p = Math.min(1, Math.max(0, scrollProgress));
  const blueprintOpacity = Math.max(0.12, 1 - p * 1.35);
  const structPhase = Math.min(1, Math.max(0, (p - 0.08) * 2.8));
  const envelopePhase = Math.min(1, Math.max(0, (p - 0.35) * 2.8));
  const completePhase = Math.min(1, Math.max(0, (p - 0.62) * 2.8));
  const constructionEquipOpacity = Math.max(0.2, Math.min(1, 1.2 - completePhase * 0.7));

  return (
    <group ref={rootGroupRef} position={[0, -0.3, 0]} scale={[0.95, 0.95, 0.95]}>
      {/* ========================================================================= */}
      {/* 1. BLUEPRINT & MEASUREMENT LAYER                                         */}
      {/* ========================================================================= */}
      <group>
        {/* Ground Blueprint Foundation Grid */}
        <gridHelper
          args={[14, 28, isLight ? '#A27B38' : '#C8A96B', isLight ? '#DCDCD4' : '#262626']}
          position={[0, -2.1, 0]}
        />

        {/* Foundation Measurement Axis Lines */}
        <group position={[0, -2.08, 0]}>
          <mesh position={[0, 0, 4.2]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 8.4, 4]} />
            <meshBasicMaterial color="#C8A96B" transparent opacity={blueprintOpacity * 0.8} />
          </mesh>
          <mesh position={[-4.2, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 8.4, 4]} />
            <meshBasicMaterial color="#C8A96B" transparent opacity={blueprintOpacity * 0.8} />
          </mesh>
          {[[-3.8, 3.8], [3.8, 3.8], [3.8, -3.8], [-3.8, -3.8]].map(([x, z], i) => (
            <mesh key={`corner-mk-${i}`} position={[x, 0.05, z]}>
              <boxGeometry args={[0.2, 0.04, 0.2]} />
              <meshBasicMaterial color="#C8A96B" transparent opacity={blueprintOpacity * 0.9} />
            </mesh>
          ))}
        </group>

        {/* Vertical Elevation Dimension Markers */}
        <group position={[-3.6, 0, 3.4]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 4.6, 4]} />
            <meshBasicMaterial color="#C8A96B" transparent opacity={blueprintOpacity * 0.6} />
          </mesh>
          {[
            { y: -2.0, label: '0.00' },
            { y: -0.5, label: '+3.20m' },
            { y: 1.0, label: '+6.40m' },
            { y: 2.5, label: '+9.60m' },
          ].map((tick, i) => (
            <group key={`tick-${i}`} position={[0, tick.y, 0]}>
              <mesh position={[0.1, 0, 0]}>
                <boxGeometry args={[0.3, 0.02, 0.02]} />
                <meshBasicMaterial color="#C8A96B" transparent opacity={blueprintOpacity * 0.8} />
              </mesh>
              <mesh position={[0.25, 0, 0]}>
                <boxGeometry args={[0.08, 0.08, 0.08]} />
                <meshBasicMaterial color="#4A90E2" transparent opacity={blueprintOpacity * 0.9} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Holographic Laser Scanner Plane */}
        <mesh ref={scanPlaneRef} position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <planeGeometry args={[9, 9]} />
          <meshBasicMaterial
            color="#C8A96B"
            wireframe
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Floating Blueprint Coordinate Dust */}
        <points ref={blueprintParticlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.05}
            color="#C8A96B"
            transparent
            opacity={blueprintOpacity * 0.7}
          />
        </points>
      </group>

      {/* ========================================================================= */}
      {/* 2. CONSTRUCTION EQUIPMENT: TOWER CRANE & SCAFFOLDING                     */}
      {/* ========================================================================= */}
      <group position={[3.2, -2.1, -1.8]}>
        {/* Crane Foundation Pad */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.2, 0.2, 1.2]} />
          <meshStandardMaterial color="#1C1C1C" roughness={0.8} />
        </mesh>

        {/* Vertical Lattice Tower Mast */}
        <group position={[0, 3.2, 0]}>
          {[[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]].map(([cx, cz], ci) => (
            <mesh key={`mast-leg-${ci}`} position={[cx, 0, cz]}>
              <cylinderGeometry args={[0.02, 0.02, 6.2, 6]} />
              <meshStandardMaterial
                color="#C8A96B"
                metalness={0.8}
                roughness={0.2}
                transparent
                opacity={constructionEquipOpacity}
              />
            </mesh>
          ))}
          {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((ly, li) => (
            <group key={`lat-tier-${li}`} position={[0, ly, 0]}>
              <mesh rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.015, 0.6, 0.015]} />
                <meshBasicMaterial color="#C8A96B" transparent opacity={constructionEquipOpacity * 0.7} />
              </mesh>
              <mesh rotation={[0, Math.PI / 2, Math.PI / 4]}>
                <boxGeometry args={[0.015, 0.6, 0.015]} />
                <meshBasicMaterial color="#C8A96B" transparent opacity={constructionEquipOpacity * 0.7} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Slewing Unit & Operator Cab */}
        <group position={[0, 6.3, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.16, 12]} />
            <meshStandardMaterial color="#2B2B2B" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.25, 0.2, 0.2]}>
            <boxGeometry args={[0.3, 0.35, 0.3]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0.36, 0.2, 0.2]}>
            <boxGeometry args={[0.08, 0.2, 0.2]} />
            <meshStandardMaterial color="#111B24" roughness={0.1} />
          </mesh>
        </group>

        {/* Rotating Crane Jib & Hoist */}
        <group ref={craneJibRef} position={[0, 6.5, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <coneGeometry args={[0.25, 1.0, 4]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Front Working Jib Boom */}
          <group position={[-2.4, 0.1, 0]}>
            <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.02, 0.02, 4.8, 6]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.1, -0.1]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, 4.8, 6]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.8} />
            </mesh>
            <mesh position={[0, -0.1, 0.1]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, 4.8, 6]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.8} />
            </mesh>
            <mesh position={[1.0, 0.35, 0]} rotation={[0, 0, -0.22]}>
              <cylinderGeometry args={[0.008, 0.008, 2.6, 4]} />
              <meshBasicMaterial color="#E0C387" />
            </mesh>
          </group>

          {/* Rear Counter-Jib with Counterweights */}
          <group position={[1.2, 0.1, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.15, 2.4, 0.2]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.7} />
            </mesh>
            <mesh position={[0.8, -0.15, 0]}>
              <boxGeometry args={[0.55, 0.35, 0.4]} />
              <meshStandardMaterial color="#383838" roughness={0.9} />
            </mesh>
          </group>

          {/* Trolley & Suspended Steel Beam */}
          <group position={[-2.8, -0.1, 0]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.2, 0.08, 0.16]} />
              <meshStandardMaterial color="#E0C387" metalness={0.9} />
            </mesh>
            <mesh position={[0, -1.1, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 2.2, 4]} />
              <meshBasicMaterial color="#E0C387" />
            </mesh>
            <group ref={craneHoistRef} position={[0, -2.2, 0]}>
              <mesh position={[0, 0.08, 0]}>
                <cylinderGeometry args={[0.05, 0.03, 0.12, 8]} />
                <meshStandardMaterial color="#C8A96B" metalness={0.9} />
              </mesh>
              <mesh position={[-0.4, 0.16, 0]} rotation={[0, 0, 0.4]}>
                <cylinderGeometry args={[0.004, 0.004, 0.45, 4]} />
                <meshBasicMaterial color="#E0C387" />
              </mesh>
              <mesh position={[0.4, 0.16, 0]} rotation={[0, 0, -0.4]}>
                <cylinderGeometry args={[0.004, 0.004, 0.45, 4]} />
                <meshBasicMaterial color="#E0C387" />
              </mesh>
              {/* Suspended Steel Beam */}
              <group position={[0, 0, 0]}>
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[1.6, 0.08, 0.04]} />
                  <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0.04, 0]}>
                  <boxGeometry args={[1.6, 0.02, 0.12]} />
                  <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[0, -0.04, 0]}>
                  <boxGeometry args={[1.6, 0.02, 0.12]} />
                  <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.2} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* Modular Construction Scaffolding */}
      <group position={[-2.4, -2.0, 0]}>
        {[0, 1.2, 2.4].map((sy, si) => (
          <group key={`scaff-level-${si}`} position={[0, sy, 0]}>
            {[[-0.3, -1.4], [0.3, -1.4], [-0.3, 1.4], [0.3, 1.4]].map(([sx, sz], spi) => (
              <mesh key={`scaff-p-${spi}`} position={[sx, 0.6, sz]}>
                <cylinderGeometry args={[0.015, 0.015, 1.2, 6]} />
                <meshStandardMaterial
                  color="#C8A96B"
                  metalness={0.7}
                  roughness={0.3}
                  transparent
                  opacity={constructionEquipOpacity * 0.85}
                />
              </mesh>
            ))}
            <mesh position={[0, 1.2, 0]}>
              <boxGeometry args={[0.65, 0.04, 2.9]} />
              <meshStandardMaterial
                color="#785928"
                roughness={0.8}
                transparent
                opacity={constructionEquipOpacity * 0.8}
              />
            </mesh>
            <mesh position={[-0.3, 1.5, 0]}>
              <boxGeometry args={[0.02, 0.02, 2.9]} />
              <meshBasicMaterial color="#F59E0B" transparent opacity={constructionEquipOpacity * 0.9} />
            </mesh>
            <mesh position={[0.3, 1.5, 0]}>
              <boxGeometry args={[0.02, 0.02, 2.9]} />
              <meshBasicMaterial color="#F59E0B" transparent opacity={constructionEquipOpacity * 0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ========================================================================= */}
      {/* 3. STRUCTURAL SKELETON (COLUMNS, SHEAR CORE & BEAMS)                     */}
      {/* ========================================================================= */}
      <group>
        {/* Central Reinforced Concrete Core */}
        <mesh ref={coreRef} position={[0.4, 0.1, -0.4]}>
          <boxGeometry args={[1.1, 4.4, 1.1]} />
          <meshStandardMaterial
            color="#222222"
            roughness={0.85}
            metalness={0.2}
            transparent
            opacity={structPhase}
          />
        </mesh>
        <mesh ref={coreWireRef} position={[0.4, 0.1, -0.4]}>
          <boxGeometry args={[1.12, 4.42, 1.12]} />
          <meshBasicMaterial
            color="#C8A96B"
            wireframe
            transparent
            opacity={blueprintOpacity * 0.9}
          />
        </mesh>

        {/* Structural Heavy Columns Grid */}
        <group ref={columnsGroupRef}>
          {[
            { x: -1.6, z: -1.6, h: 4.4, y: 0.1 },
            { x: -1.6, z: 1.6, h: 4.4, y: 0.1 },
            { x: 1.6, z: -1.6, h: 4.4, y: 0.1 },
            { x: 1.6, z: 1.6, h: 4.4, y: 0.1 },
            { x: -0.2, z: 1.6, h: 4.4, y: 0.1 },
            { x: -1.6, z: 0.0, h: 4.4, y: 0.1 },
            { x: -2.3, z: 0.8, h: 2.2, y: -0.9 },
          ].map((col, idx) => (
            <group key={`col-str-${idx}`}>
              <mesh position={[col.x, col.y, col.z]}>
                <cylinderGeometry args={[0.07, 0.07, col.h, 8]} />
                <meshStandardMaterial
                  color="#C8A96B"
                  metalness={0.85}
                  roughness={0.25}
                  transparent
                  opacity={structPhase}
                />
              </mesh>
              <mesh position={[col.x, col.y, col.z]}>
                <cylinderGeometry args={[0.075, 0.075, col.h, 6]} />
                <meshBasicMaterial
                  color="#C8A96B"
                  wireframe
                  transparent
                  opacity={blueprintOpacity * 0.7}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ========================================================================= */}
      {/* 4. BUILDING ENVELOPE: SLABS, WALLS, GLASS CURTAIN WALLS & ROOFTOP         */}
      {/* ========================================================================= */}
      <group ref={slabsGroupRef}>
        {/* --- FOUNDATION & GROUND PODIUM --- */}
        <group position={[0, -2.0, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[4.8, 0.22, 4.4]} />
            <meshStandardMaterial
              color={completePhase > 0.4 ? '#181818' : '#222222'}
              roughness={0.8}
              transparent
              opacity={Math.max(blueprintOpacity * 0.5, envelopePhase)}
            />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[4.82, 0.24, 4.42]} />
            <meshBasicMaterial color="#C8A96B" wireframe transparent opacity={blueprintOpacity} />
          </mesh>

          {/* Stepped Entrance Terrace */}
          <mesh position={[0, -0.06, 2.4]}>
            <boxGeometry args={[2.6, 0.12, 1.0]} />
            <meshStandardMaterial color="#262626" roughness={0.7} transparent opacity={envelopePhase} />
          </mesh>
          <mesh position={[0, -0.12, 2.8]}>
            <boxGeometry args={[2.2, 0.1, 0.8]} />
            <meshStandardMaterial color="#1E1E1E" roughness={0.7} transparent opacity={envelopePhase} />
          </mesh>

          {/* Planter / Water Feature */}
          <mesh position={[-2.0, 0.08, 1.8]}>
            <boxGeometry args={[0.7, 0.16, 1.2]} />
            <meshStandardMaterial color="#141414" roughness={0.9} transparent opacity={completePhase} />
          </mesh>
          <mesh position={[-2.0, 0.15, 1.8]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.6, 1.1]} />
            <meshStandardMaterial
              color="#1B3A4B"
              metalness={0.9}
              roughness={0.05}
              transparent
              opacity={completePhase * 0.9}
            />
          </mesh>
        </group>

        {/* --- LEVEL 1: GROUND FLOOR GALLERY & LIVING --- */}
        <group position={[0, -1.25, 0]}>
          <mesh position={[1.4, 0, -1.2]}>
            <boxGeometry args={[1.4, 1.3, 0.18]} />
            <meshStandardMaterial
              color={completePhase > 0.5 ? '#1C1D1F' : '#2A2A2A'}
              roughness={0.8}
              transparent
              opacity={envelopePhase}
            />
          </mesh>

          {/* Panoramic Glass Walls */}
          <mesh position={[-0.4, 0, 1.5]}>
            <boxGeometry args={[2.4, 1.25, 0.04]} />
            <meshPhysicalMaterial
              color="#0E1E28"
              transmission={0.88}
              opacity={envelopePhase * 0.85}
              transparent
              roughness={0.08}
              metalness={0.15}
              reflectivity={0.9}
              ior={1.52}
            />
          </mesh>
          <mesh position={[-1.7, 0, 0.1]}>
            <boxGeometry args={[0.04, 1.25, 2.6]} />
            <meshPhysicalMaterial
              color="#0E1E28"
              transmission={0.88}
              opacity={envelopePhase * 0.85}
              transparent
              roughness={0.08}
              metalness={0.15}
              reflectivity={0.9}
              ior={1.52}
            />
          </mesh>

          {/* Architectural Window Mullions */}
          <mesh position={[-0.4, 0, 1.52]}>
            <boxGeometry args={[0.04, 1.28, 0.04]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.8} transparent opacity={envelopePhase} />
          </mesh>
          <mesh position={[0.4, 0, 1.52]}>
            <boxGeometry args={[0.04, 1.28, 0.04]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.8} transparent opacity={envelopePhase} />
          </mesh>

          {/* Modern Entrance Portal */}
          <mesh position={[0.9, -0.05, 1.52]}>
            <boxGeometry args={[0.7, 1.15, 0.06]} />
            <meshStandardMaterial
              color="#C8A96B"
              metalness={0.7}
              roughness={0.3}
              transparent
              opacity={completePhase}
            />
          </mesh>
          <mesh position={[0.9, -0.05, 1.53]}>
            <boxGeometry args={[0.62, 1.08, 0.02]} />
            <meshStandardMaterial color="#2B1D14" roughness={0.6} transparent opacity={completePhase} />
          </mesh>

          {/* Floating Staircase */}
          {[0, 1, 2, 3, 4].map((stepIdx) => (
            <mesh
              key={`stair-${stepIdx}`}
              position={[-0.5 + stepIdx * 0.15, -0.5 + stepIdx * 0.22, -0.8]}
            >
              <boxGeometry args={[0.3, 0.04, 0.6]} />
              <meshStandardMaterial
                color="#C8A96B"
                metalness={0.8}
                roughness={0.3}
                transparent
                opacity={completePhase}
              />
            </mesh>
          ))}
        </group>

        {/* --- INTERMEDIATE FIRST FLOOR SLAB (CANTILEVERED TERRACE) --- */}
        <group position={[0, -0.55, 0]}>
          <mesh position={[-0.3, 0, 0.2]}>
            <boxGeometry args={[4.4, 0.2, 4.0]} />
            <meshStandardMaterial
              color={completePhase > 0.4 ? '#18191B' : '#262626'}
              roughness={0.8}
              transparent
              opacity={envelopePhase}
            />
          </mesh>
          <mesh position={[-0.3, 0, 0.2]}>
            <boxGeometry args={[4.42, 0.22, 4.02]} />
            <meshBasicMaterial color="#C8A96B" wireframe transparent opacity={blueprintOpacity} />
          </mesh>
          <mesh position={[-2.48, 0, 0.2]}>
            <boxGeometry args={[0.04, 0.2, 4.0]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.2} transparent opacity={completePhase} />
          </mesh>
        </group>

        {/* --- LEVEL 2: CANTILEVERED MASTER SUITE & BALCONY --- */}
        <group position={[-0.3, 0.2, 0.2]}>
          <mesh position={[-0.7, 0, -0.3]}>
            <boxGeometry args={[2.4, 1.25, 2.6]} />
            <meshStandardMaterial
              color={completePhase > 0.5 ? '#151618' : '#222222'}
              roughness={0.85}
              metalness={0.1}
              transparent
              opacity={envelopePhase}
            />
          </mesh>

          <mesh position={[-0.7, 0, 1.02]}>
            <boxGeometry args={[2.3, 1.2, 0.04]} />
            <meshPhysicalMaterial
              color="#0E1E28"
              transmission={0.85}
              opacity={envelopePhase * 0.85}
              transparent
              roughness={0.06}
              metalness={0.15}
              reflectivity={0.9}
            />
          </mesh>

          {/* Vertical Louvers */}
          {[-1.6, -1.4, -1.2, -1.0, -0.8, -0.6].map((lx, li) => (
            <mesh key={`louver-${li}`} position={[lx, 0, 1.1]}>
              <boxGeometry args={[0.03, 1.22, 0.12]} />
              <meshStandardMaterial
                color="#C8A96B"
                metalness={0.8}
                roughness={0.3}
                transparent
                opacity={completePhase}
              />
            </mesh>
          ))}

          {/* Balcony */}
          <group position={[1.1, 0, 0.3]}>
            <mesh position={[0, -0.58, 0]}>
              <boxGeometry args={[1.5, 0.06, 2.2]} />
              <meshStandardMaterial color="#2B1E16" roughness={0.7} transparent opacity={completePhase} />
            </mesh>
            <mesh position={[0.72, -0.15, 0]}>
              <boxGeometry args={[0.02, 0.8, 2.2]} />
              <meshPhysicalMaterial
                color="#C8A96B"
                transmission={0.8}
                opacity={completePhase * 0.7}
                transparent
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0, -0.15, 1.08]}>
              <boxGeometry args={[1.44, 0.8, 0.02]} />
              <meshPhysicalMaterial
                color="#C8A96B"
                transmission={0.8}
                opacity={completePhase * 0.7}
                transparent
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0.72, 0.26, 0]}>
              <boxGeometry args={[0.04, 0.03, 2.22]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.9} transparent opacity={completePhase} />
            </mesh>
          </group>
        </group>

        {/* --- LEVEL 3: ROOFTOP PENTHOUSE & PERGOLA --- */}
        <group position={[0, 1.45, 0]}>
          <mesh position={[0.2, -0.55, -0.1]}>
            <boxGeometry args={[3.2, 0.18, 3.2]} />
            <meshStandardMaterial
              color={completePhase > 0.4 ? '#18191B' : '#262626'}
              roughness={0.8}
              transparent
              opacity={envelopePhase}
            />
          </mesh>
          <mesh position={[0.2, -0.55, -0.1]}>
            <boxGeometry args={[3.22, 0.2, 3.22]} />
            <meshBasicMaterial color="#C8A96B" wireframe transparent opacity={blueprintOpacity} />
          </mesh>

          <mesh position={[0.4, 0, -0.2]}>
            <boxGeometry args={[1.8, 0.95, 1.8]} />
            <meshPhysicalMaterial
              color="#0E1E28"
              transmission={0.88}
              opacity={envelopePhase * 0.8}
              transparent
              roughness={0.08}
              metalness={0.15}
              reflectivity={0.9}
            />
          </mesh>

          <mesh position={[0.4, 0.55, -0.2]}>
            <boxGeometry args={[2.1, 0.12, 2.1]} />
            <meshStandardMaterial
              color="#1C1D1F"
              roughness={0.8}
              transparent
              opacity={envelopePhase}
            />
          </mesh>

          {/* Pergola */}
          <group position={[-0.8, 0.1, 0.2]}>
            {[[-0.7, -0.7], [0.7, -0.7], [0.7, 0.7], [-0.7, 0.7]].map(([px, pz], pi) => (
              <mesh key={`pergola-post-${pi}`} position={[px, 0.2, pz]}>
                <cylinderGeometry args={[0.03, 0.03, 1.2, 6]} />
                <meshStandardMaterial
                  color="#C8A96B"
                  metalness={0.9}
                  roughness={0.2}
                  transparent
                  opacity={completePhase}
                />
              </mesh>
            ))}
            {[-0.6, -0.35, -0.1, 0.15, 0.4, 0.65].map((slatZ, si) => (
              <mesh key={`pergola-slat-${si}`} position={[0, 0.82, slatZ]}>
                <boxGeometry args={[1.7, 0.04, 0.08]} />
                <meshStandardMaterial
                  color="#C8A96B"
                  metalness={0.85}
                  roughness={0.25}
                  transparent
                  opacity={completePhase}
                />
              </mesh>
            ))}
          </group>

          {/* Solar Panels */}
          <group position={[0.4, 0.63, -0.2]}>
            <mesh position={[-0.4, 0, 0]} rotation={[-0.15, 0, 0]}>
              <boxGeometry args={[0.8, 0.02, 0.7]} />
              <meshStandardMaterial color="#0F172A" metalness={0.9} roughness={0.1} transparent opacity={completePhase} />
            </mesh>
            <mesh position={[0.4, 0, 0]} rotation={[-0.15, 0, 0]}>
              <boxGeometry args={[0.8, 0.02, 0.7]} />
              <meshStandardMaterial color="#0F172A" metalness={0.9} roughness={0.1} transparent opacity={completePhase} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ========================================================================= */}
      {/* 5. LIGHTING & ATMOSPHERE                                                 */}
      {/* ========================================================================= */}
      <group>
        <ambientLight intensity={isLight ? 0.95 : 0.45} />
        <directionalLight position={[7, 12, 8]} intensity={isLight ? 1.8 : 1.5} color="#FFFFFF" />
        <directionalLight position={[-6, 4, -6]} intensity={isLight ? 0.7 : 0.5} color={isLight ? '#FDE68A' : '#60A5FA'} />

        <group ref={lightsGroupRef}>
          <pointLight
            position={[-0.3, -1.2, 0.5]}
            intensity={completePhase * 1.8}
            distance={4.5}
            color="#FBBF24"
            userData={{ baseIntensity: 1.8 }}
          />
          <pointLight
            position={[-0.5, 0.2, 0.4]}
            intensity={completePhase * 2.0}
            distance={4.5}
            color="#FBBF24"
            userData={{ baseIntensity: 2.0 }}
          />
          <pointLight
            position={[0.4, 1.4, -0.2]}
            intensity={completePhase * 1.5}
            distance={4.0}
            color="#F59E0B"
            userData={{ baseIntensity: 1.5 }}
          />
        </group>

        <pointLight
          position={[3.0, 3.5, -1.5]}
          intensity={constructionEquipOpacity * 1.2}
          distance={6.0}
          color="#C8A96B"
        />
        <pointLight
          position={[-2.8, -1.6, 2.8]}
          intensity={completePhase * 0.8}
          distance={3.5}
          color="#E0C387"
        />
      </group>
    </group>
  );
}
