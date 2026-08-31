'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';

interface SigmaMonumentHero3DProps {
  progress?: number; // 0 to 1
  explosionFactor?: number; // 0 to 1
  mousePos?: { x: number; y: number };
  autoRotate?: boolean;
}

export function SigmaMonumentHero3D({
  progress = 0.5,
  explosionFactor = 0,
  mousePos = { x: 0, y: 0 },
  autoRotate = true,
}: SigmaMonumentHero3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const craneJibRef = useRef<THREE.Group>(null);
  const craneHoistRef = useRef<THREE.Group>(null);
  const droneRef = useRef<THREE.Group>(null);
  const scannerRef = useRef<THREE.Mesh>(null);
  const coreGlowRef = useRef<THREE.PointLight>(null);
  const cloudsRef = useRef<THREE.Group>(null);

  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Smooth frame interpolation
  const progressRef = useRef(progress);
  const explosionRef = useRef(explosionFactor);

  // Holographic blueprint particles
  const particleCount = 60;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = Math.random() * 8 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Smooth damp towards target
    progressRef.current = THREE.MathUtils.damp(progressRef.current, progress, 4.5, delta);
    explosionRef.current = THREE.MathUtils.damp(explosionRef.current, explosionFactor, 4.5, delta);

    // Root Group Dynamic Float & Parallax
    if (rootRef.current) {
      if (autoRotate) {
        rootRef.current.rotation.y = t * 0.08 + mousePos.x * 0.35;
      } else {
        rootRef.current.rotation.y = THREE.MathUtils.damp(
          rootRef.current.rotation.y,
          mousePos.x * 0.45,
          3.0,
          delta
        );
      }
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        0.16 + mousePos.y * 0.12,
        3.0,
        delta
      );
      rootRef.current.position.y = Math.sin(t * 0.7) * 0.06 - 0.35;
    }

    // Rotating Crane Dynamics
    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = Math.sin(t * 0.4) * 0.55 - 0.25;
    }
    if (craneHoistRef.current) {
      craneHoistRef.current.position.y = Math.sin(t * 0.8) * 0.35 - 0.2;
    }

    // Autonomous Geodetic Drone Orbiting
    if (droneRef.current) {
      const droneRadius = 4.6;
      droneRef.current.position.x = Math.cos(t * 0.6) * droneRadius;
      droneRef.current.position.z = Math.sin(t * 0.6) * droneRadius;
      droneRef.current.position.y = Math.sin(t * 1.2) * 0.4 + 3.2;
      droneRef.current.rotation.y = -t * 0.6 + Math.PI / 2;
    }

    // Laser Telemetry Scanner Plane
    if (scannerRef.current) {
      scannerRef.current.position.y = Math.sin(t * 1.3) * 3.2 + 2.0;
    }

    // Pulsing Core Telemetry Light
    if (coreGlowRef.current) {
      coreGlowRef.current.intensity = (1.5 + Math.sin(t * 2.5) * 0.5) * (1 - explosionRef.current * 0.5);
    }

    // Clouds Float
    if (cloudsRef.current) {
      cloudsRef.current.position.y = Math.sin(t * 0.4) * 0.15;
    }
  });

  const p = Math.max(0, Math.min(1, progress));
  const exp = Math.max(0, Math.min(1, explosionFactor));

  // Phase Growth Multipliers
  const fSigmaCore = Math.max(0.15, Math.min(1, p * 1.6));
  const fSteelFrame = Math.max(0.05, Math.min(1, (p - 0.2) * 2.5));
  const fGlassFacade = Math.max(0.02, Math.min(1, (p - 0.45) * 2.6));
  const fCrownCrane = Math.max(0.3, Math.min(1, p * 1.5));

  // Color Tokens
  const goldColor = isLight ? '#9E7728' : '#C8A96B';
  const concreteColor = isLight ? '#EAEAE4' : '#C8C8C0';
  const darkMonolithColor = isLight ? '#2B2B2B' : '#141414';
  const glassColor = isLight ? '#7FB3D5' : '#38BDF8';
  const craneYellow = isLight ? '#E5A00D' : '#F59E0B';

  return (
    <group ref={rootRef} position={[0, -0.4, 0]} scale={[0.88, 0.88, 0.88]}>
      {/* ===================================================================== */}
      {/* 1. FOUNDATION ISLAND & SUBTERRANEAN STRATA                             */}
      {/* ===================================================================== */}
      <group position={[0, -exp * 2.2, 0]}>
        {/* Floating Geological Cross-Section */}
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.4, 0.4, 8.4]} />
          <meshStandardMaterial color={concreteColor} roughness={0.7} metalness={0.15} />
        </mesh>
        <mesh position={[0, -0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.1, 0.5, 8.1]} />
          <meshStandardMaterial color={isLight ? '#C49A6C' : '#8A5D3B'} roughness={0.9} />
        </mesh>
        <mesh position={[0, -1.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.3, 0.45, 7.3]} />
          <meshStandardMaterial color={isLight ? '#9E9E96' : '#2A2A28'} roughness={0.95} />
        </mesh>

        {/* 16 Deep Foundation Piles */}
        {[-3.0, -1.0, 1.0, 3.0].map((px) =>
          [-2.6, -0.8, 0.8, 2.6].map((pz) => (
            <mesh key={`pile-${px}-${pz}`} position={[px, -1.9, pz]} castShadow>
              <cylinderGeometry args={[0.12, 0.12, 1.2, 8]} />
              <meshStandardMaterial color={goldColor} metalness={0.8} roughness={0.3} />
            </mesh>
          ))
        )}

        {/* Blueprint Ground Foundation Grid */}
        <gridHelper
          args={[14, 28, goldColor, isLight ? '#DCDCD4' : '#252525']}
          position={[0, 0.02, 0]}
        />
      </group>

      {/* ===================================================================== */}
      {/* 2. THE MONUMENTAL 'Σ' (SIGMA) ARCHITECTURAL MEGA-STRUCTURE            */}
      {/* ===================================================================== */}
      <group position={[-0.2, -exp * 0.6, 0]} scale={[1, fSigmaCore, 1]}>
        {/* Σ Top Horizontal Cantilever Wing */}
        <mesh position={[0.2, 4.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.5, 2.4]} />
          <meshStandardMaterial color={darkMonolithColor} roughness={0.4} metalness={0.8} />
        </mesh>
        {/* Gold Architectural Trim on Top Wing */}
        <mesh position={[0.2, 4.66, 0]}>
          <boxGeometry args={[3.62, 0.05, 2.42]} />
          <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Σ Upper Diagonal Structural Truss Wing */}
        <mesh position={[-0.4, 3.3, 0]} rotation={[0, 0, -0.62]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 2.5, 2.3]} />
          <meshStandardMaterial color={darkMonolithColor} roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Σ Central Nexus Knot (The Point of Sigma) */}
        <mesh position={[-1.1, 2.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.6, 2.32]} />
          <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Σ Lower Diagonal Structural Truss Wing */}
        <mesh position={[-0.4, 1.1, 0]} rotation={[0, 0, 0.62]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 2.5, 2.3]} />
          <meshStandardMaterial color={darkMonolithColor} roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Σ Bottom Horizontal Foundation Wing */}
        <mesh position={[0.2, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.5, 2.4]} />
          <meshStandardMaterial color={darkMonolithColor} roughness={0.4} metalness={0.8} />
        </mesh>
        {/* Gold Architectural Trim on Bottom Wing */}
        <mesh position={[0.2, 0.51, 0]}>
          <boxGeometry args={[3.62, 0.05, 2.42]} />
          <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Interior Illuminating Core Light */}
        <pointLight
          ref={coreGlowRef}
          position={[-0.5, 2.2, 0]}
          color={goldColor}
          intensity={1.8}
          distance={6}
        />
      </group>

      {/* ===================================================================== */}
      {/* 3. STRUCTURAL STEEL SKELETON & MULTI-FLOOR SLABS                      */}
      {/* ===================================================================== */}
      <group position={[0.4, exp * 0.8, 0]} scale={[1, fSteelFrame, 1]}>
        {/* 4 Multi-Tier Floor Slabs nestled inside the Sigma structure */}
        {[0.8, 1.8, 2.8, 3.8].map((floorY, idx) => (
          <group key={`floor-${idx}`} position={[0.2, floorY, 0]}>
            {/* Slab Deck */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.8, 0.14, 2.2]} />
              <meshStandardMaterial color={concreteColor} roughness={0.6} metalness={0.15} />
            </mesh>
            {/* Edge Rebar & Structural Edge Trim */}
            <mesh position={[1.4, 0, 0]}>
              <boxGeometry args={[0.08, 0.16, 2.22]} />
              <meshStandardMaterial color={goldColor} metalness={0.9} />
            </mesh>
          </group>
        ))}

        {/* Perimeter Heavy Steel Columns */}
        {[
          [1.5, 1.0],
          [1.5, -1.0],
          [-0.8, 1.0],
          [-0.8, -1.0],
        ].map(([cx, cz], i) => (
          <mesh key={`col-${i}`} position={[cx, 2.3, cz]} castShadow>
            <boxGeometry args={[0.2, 3.8, 0.2]} />
            <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* 4. HIGH-PERFORMANCE UNITIZED GLASS CURTAIN WALL                       */}
      {/* ===================================================================== */}
      <group position={[0.4, exp * 1.8, 0]} scale={[1, fGlassFacade, 1]}>
        <mesh position={[0.2, 2.3, 0]}>
          <boxGeometry args={[2.9, 3.9, 2.3]} />
          <meshPhysicalMaterial
            color={glassColor}
            transmission={0.88}
            opacity={0.5}
            transparent
            roughness={0.05}
            metalness={0.15}
            ior={1.52}
          />
        </mesh>
        {/* Aluminum Mullion Geometry */}
        <mesh position={[0.2, 2.3, 0]}>
          <boxGeometry args={[2.92, 3.92, 2.32]} />
          <meshStandardMaterial color="#0F172A" wireframe transparent opacity={0.35} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* 5. ROOFTOP TOWER CRANE, TELEMETRY BEACONS & AUTONOMOUS DRONE          */}
      {/* ===================================================================== */}
      <group position={[0, exp * 2.8, 0]}>
        {/* Rotating Tower Crane on Rooftop */}
        <group position={[1.4, 4.4, -1.2]} scale={[1, fCrownCrane, 1]}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 2.4, 8]} />
            <meshStandardMaterial color={craneYellow} metalness={0.8} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[0.28, 2.42, 0.28]} />
            <meshStandardMaterial color="#111111" wireframe transparent opacity={0.3} />
          </mesh>

          {/* Revolving Jib & Payload */}
          <group ref={craneJibRef} position={[0, 2.4, 0]}>
            <mesh position={[-1.2, 0.05, 0]}>
              <boxGeometry args={[3.2, 0.15, 0.15]} />
              <meshStandardMaterial color={craneYellow} metalness={0.8} />
            </mesh>
            <mesh position={[0.8, 0.05, 0]}>
              <boxGeometry args={[1.4, 0.15, 0.15]} />
              <meshStandardMaterial color={craneYellow} metalness={0.8} />
            </mesh>
            <mesh position={[1.2, 0.15, 0]} castShadow>
              <boxGeometry args={[0.5, 0.35, 0.3]} />
              <meshStandardMaterial color="#475569" roughness={0.9} />
            </mesh>

            {/* Hoist Cable & Slab */}
            <group ref={craneHoistRef} position={[-1.8, 0, 0]}>
              <mesh position={[0, -0.9, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 1.8, 4]} />
                <meshStandardMaterial color="#94A3B8" metalness={0.9} />
              </mesh>
              <mesh position={[0, -1.8, 0]} castShadow>
                <boxGeometry args={[0.9, 0.15, 0.6]} />
                <meshStandardMaterial color={concreteColor} roughness={0.6} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Autonomous Geodetic Laser Drone */}
        <group ref={droneRef} position={[3.5, 3.2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.08, 0.3]} />
            <meshStandardMaterial color="#0F172A" metalness={0.9} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#38BDF8" />
          </mesh>
          <pointLight color="#38BDF8" intensity={0.6} distance={2.5} />
        </group>

        {/* Floating Low-Poly Clouds */}
        <group ref={cloudsRef}>
          {[
            [-4.2, 5.2, -2.8, 1.1],
            [4.0, 4.4, 2.5, 0.9],
            [-3.8, 2.8, 3.2, 0.8],
          ].map(([cx, cy, cz, scale], ci) => (
            <group key={`cloud-${ci}`} position={[cx, cy, cz]} scale={[scale, scale * 0.7, scale]}>
              <mesh>
                <sphereGeometry args={[0.6, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
              </mesh>
              <mesh position={[0.4, 0.1, 0]}>
                <sphereGeometry args={[0.45, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
              </mesh>
              <mesh position={[-0.4, -0.05, 0]}>
                <sphereGeometry args={[0.5, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ===================================================================== */}
      {/* 6. HOLOGRAPHIC DUST PARTICLES & LIGHTING STUDIO                       */}
      {/* ===================================================================== */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.04} color={goldColor} transparent opacity={0.6} />
      </points>

      {/* 3D Scene Lighting */}
      <ambientLight intensity={isLight ? 1.1 : 0.65} />
      <directionalLight position={[12, 18, 10]} intensity={isLight ? 1.9 : 1.6} castShadow />
      <directionalLight position={[-10, 8, -8]} intensity={isLight ? 0.8 : 0.6} color={goldColor} />
      <pointLight position={[2, 3, 2]} intensity={1.2} color="#FBBF24" />
      <pointLight position={[-3, 1, -2]} intensity={0.7} color="#38BDF8" />
    </group>
  );
}
