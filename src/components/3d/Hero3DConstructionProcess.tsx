'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';

interface Hero3DConstructionProcessProps {
  progress?: number; // 0 (start/ground) to 1 (fully completed/exploded)
  explosionFactor?: number; // 0 to 1 vertical separation
  mousePos?: { x: number; y: number };
  autoRotate?: boolean;
}

export function Hero3DConstructionProcess({
  progress = 0,
  explosionFactor = 0,
  mousePos = { x: 0, y: 0 },
  autoRotate = true,
}: Hero3DConstructionProcessProps) {
  const rootRef = useRef<THREE.Group>(null);
  const craneJibRef = useRef<THREE.Group>(null);
  const craneHoistRef = useRef<THREE.Group>(null);
  const excavatorArmRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  const laserScannerRef = useRef<THREE.Mesh>(null);

  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Smooth frame interpolation ref
  const smoothProgressRef = useRef(progress);
  const smoothExplosionRef = useRef(explosionFactor);

  // Smooth frame updates
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Damp scroll and explosion
    smoothProgressRef.current = THREE.MathUtils.damp(smoothProgressRef.current, progress, 4.5, delta);
    smoothExplosionRef.current = THREE.MathUtils.damp(smoothExplosionRef.current, explosionFactor, 4.5, delta);

    // Root Group Rotation & Mouse Parallax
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
        0.18 + mousePos.y * 0.12,
        3.0,
        delta
      );
      rootRef.current.position.y = Math.sin(t * 0.6) * 0.06 - 0.4;
    }

    // Crane Jib Rotation & Hoist Dynamics
    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = Math.sin(t * 0.35) * 0.5 - 0.2;
    }
    if (craneHoistRef.current) {
      craneHoistRef.current.position.y = Math.sin(t * 0.7) * 0.35 - 0.2;
    }

    // Excavator Arm Movement
    if (excavatorArmRef.current) {
      excavatorArmRef.current.rotation.z = Math.sin(t * 0.8) * 0.15 - 0.18;
    }

    // Cement Mixer Rotation
    if (mixerRef.current) {
      mixerRef.current.rotation.x = t * 1.8;
    }

    // Clouds Float Animation
    if (cloudsRef.current) {
      cloudsRef.current.position.y = Math.sin(t * 0.45) * 0.18;
    }

    // Laser Telemetry Scanner Plane Sweep
    if (laserScannerRef.current) {
      laserScannerRef.current.position.y = Math.sin(t * 1.2) * 2.8 + 1.2;
    }
  });

  const p = Math.max(0, Math.min(1, progress));
  const exp = Math.max(0, Math.min(1, explosionFactor));

  // Construction Phase Growth Factors
  const fGround = 1.0;
  const fCore = Math.max(0.01, Math.min(1, (p - 0.1) * 3.0));
  const fGF = Math.max(0.01, Math.min(1, (p - 0.25) * 3.0));
  const fF1 = Math.max(0.01, Math.min(1, (p - 0.45) * 3.0));
  const fMEP = Math.max(0.01, Math.min(1, (p - 0.60) * 3.0));
  const fFacade = Math.max(0.01, Math.min(1, (p - 0.75) * 3.0));
  const fCrane = Math.max(0.3, Math.min(1, p * 1.5));

  // Theme-aware Color Palette
  const earthColor = isLight ? '#C49A6C' : '#8A5D3B';
  const rockColor = isLight ? '#9E9E96' : '#323230';
  const concreteMat = isLight ? '#EAEAE4' : '#C8C8C0';
  const shearCoreMat = isLight ? '#D0D0C8' : '#383838';
  const steelMat = isLight ? '#8B652A' : '#C8A96B';
  const timberMat = '#D97706';
  const brickMat = '#B91C1C';
  const craneYellow = isLight ? '#E5A00D' : '#F59E0B';
  const blueCabin = '#1E3A8A';

  return (
    <group ref={rootRef} position={[0, -0.4, 0]} scale={[0.84, 0.84, 0.84]}>
      {/* ===================================================================== */}
      {/* LAYER 0: GEOTECHNICAL SUBSTRUCTURE & FOUNDATION PILES                 */}
      {/* ===================================================================== */}
      <group position={[0, -exp * 2.2, 0]}>
        {/* Foundation Mat Base Slab */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.6, 0.4, 8.6]} />
          <meshStandardMaterial color={concreteMat} roughness={0.7} metalness={0.1} />
        </mesh>

        {/* Geological Earth Stratum Cross-Section */}
        <mesh position={[0, -0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.3, 0.5, 8.3]} />
          <meshStandardMaterial color={earthColor} roughness={0.9} />
        </mesh>

        {/* Bedrock Strata Steps */}
        <mesh position={[0, -0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.5, 0.45, 7.5]} />
          <meshStandardMaterial color={rockColor} roughness={0.95} />
        </mesh>
        <mesh position={[0, -1.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 0.35, 6.2]} />
          <meshStandardMaterial color={rockColor} roughness={0.95} />
        </mesh>

        {/* 16 Deep Bored Foundation Piles */}
        {[-3.0, -1.0, 1.0, 3.0].map((px) =>
          [-2.6, -0.8, 0.8, 2.6].map((pz) => (
            <mesh key={`pile-${px}-${pz}`} position={[px, -1.9, pz]} castShadow>
              <cylinderGeometry args={[0.12, 0.12, 1.2, 8]} />
              <meshStandardMaterial color="#64748B" metalness={0.8} roughness={0.3} />
            </mesh>
          ))
        )}

        {/* Soil Excavation Terrace & Rear Perimeter */}
        <mesh position={[-2.8, 0.3, -2.2]} rotation={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[2.8, 0.3, 2.6]} />
          <meshStandardMaterial color={earthColor} roughness={0.9} />
        </mesh>
        <mesh position={[-2.4, 0.55, -2.0]} castShadow>
          <cylinderGeometry args={[0.9, 1.4, 0.3, 8]} />
          <meshStandardMaterial color={earthColor} roughness={0.9} />
        </mesh>

        {/* Landscaped Trees on Boundary */}
        <group position={[-3.2, 0.4, -3.2]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.1, 0.8, 6]} />
            <meshStandardMaterial color="#5C4033" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <sphereGeometry args={[0.65, 8, 8]} />
            <meshStandardMaterial color="#2E6F40" roughness={0.8} />
          </mesh>
        </group>
        <group position={[3.6, 0.4, 2.8]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.1, 0.8, 6]} />
            <meshStandardMaterial color="#5C4033" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.0, 0]} castShadow>
            <sphereGeometry args={[0.55, 8, 8]} />
            <meshStandardMaterial color="#387C44" roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 1: HEAVY SITE MACHINERY, CABIN & BLUEPRINT WORKSTATION          */}
      {/* ===================================================================== */}
      <group position={[0, -exp * 1.2, 0]}>
        {/* Yellow Excavator on Earth Mound */}
        <group position={[-2.6, 0.4, -1.8]} rotation={[0, 0.5, 0]}>
          <mesh position={[-0.4, 0.15, 0]} castShadow>
            <boxGeometry args={[0.3, 0.3, 1.6]} />
            <meshStandardMaterial color="#1E1E1E" roughness={0.9} />
          </mesh>
          <mesh position={[0.4, 0.15, 0]} castShadow>
            <boxGeometry args={[0.3, 0.3, 1.6]} />
            <meshStandardMaterial color="#1E1E1E" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[1.0, 0.5, 1.2]} />
            <meshStandardMaterial color={craneYellow} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0.25, 0.55, 0.3]}>
            <boxGeometry args={[0.45, 0.35, 0.55]} />
            <meshPhysicalMaterial color="#60A5FA" transmission={0.7} transparent opacity={0.6} />
          </mesh>
          {/* Articulated Arm */}
          <group position={[-0.2, 0.5, 0.6]}>
            <mesh position={[0, 0.5, 0.4]} rotation={[0.4, 0, 0]} castShadow>
              <boxGeometry args={[0.15, 1.1, 0.18]} />
              <meshStandardMaterial color={craneYellow} metalness={0.7} />
            </mesh>
            <group ref={excavatorArmRef} position={[0, 1.0, 0.8]}>
              <mesh position={[0, 0.4, 0.3]} rotation={[-0.6, 0, 0]} castShadow>
                <boxGeometry args={[0.12, 0.9, 0.14]} />
                <meshStandardMaterial color={craneYellow} metalness={0.7} />
              </mesh>
              <mesh position={[0, 0.8, 0.6]} rotation={[-0.2, 0, 0]} castShadow>
                <boxGeometry args={[0.35, 0.35, 0.4]} />
                <meshStandardMaterial color="#333333" metalness={0.9} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Blue Site Container Cabin */}
        <group position={[3.2, 0.2, 1.2]} rotation={[0, -0.1, 0]}>
          <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 1.4, 2.4]} />
            <meshStandardMaterial color={blueCabin} metalness={0.4} roughness={0.5} />
          </mesh>
          <mesh position={[-0.81, 0.8, 0]}>
            <boxGeometry args={[0.02, 0.5, 0.8]} />
            <meshStandardMaterial color="#E2E8F0" />
          </mesh>
        </group>

        {/* Blueprint Table with Rolled Plans & Yellow Hardhat */}
        <group position={[-1.8, 0.2, 2.4]} rotation={[0, 0.15, 0]}>
          <mesh position={[-0.6, 0.35, 0]}>
            <boxGeometry args={[0.08, 0.7, 0.7]} />
            <meshStandardMaterial color={timberMat} />
          </mesh>
          <mesh position={[0.6, 0.35, 0]}>
            <boxGeometry args={[0.08, 0.7, 0.7]} />
            <meshStandardMaterial color={timberMat} />
          </mesh>
          <mesh position={[0, 0.72, 0]} castShadow>
            <boxGeometry args={[1.6, 0.05, 0.9]} />
            <meshStandardMaterial color="#FBBF24" />
          </mesh>
          <mesh position={[0, 0.76, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.2, 0.7]} />
            <meshStandardMaterial color="#DBEAFE" />
          </mesh>
          <mesh position={[-0.3, 0.85, 0.1]} castShadow>
            <sphereGeometry args={[0.2, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={craneYellow} metalness={0.3} />
          </mesh>
          <mesh position={[-1.0, 0.1, 0.4]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color="#E0E7FF" />
          </mesh>
        </group>

        {/* Rotating Cement Mixer */}
        <group position={[1.4, 0.2, 0.8]} rotation={[0, -0.6, 0]}>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.1, 0.5, 0.6]} />
            <meshStandardMaterial color="#1F2937" />
          </mesh>
          <group ref={mixerRef} position={[0, 0.6, 0]} rotation={[0, 0, 0.4]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.35, 0.45, 0.7, 12]} />
              <meshStandardMaterial color={craneYellow} metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        </group>

        {/* Rebar Bundles, Bricks & Cones */}
        <mesh position={[0.8, 0.45, 2.4]} castShadow>
          <boxGeometry args={[0.8, 0.5, 0.8]} />
          <meshStandardMaterial color="#9CA3AF" />
        </mesh>
        <mesh position={[1.8, 0.55, 2.6]} castShadow>
          <boxGeometry args={[0.9, 0.7, 0.7]} />
          <meshStandardMaterial color={brickMat} />
        </mesh>
        {[[2.2, 2.6], [3.2, 3.2], [-0.5, 3.6]].map(([cx, cz], ci) => (
          <mesh key={`cone-${ci}`} position={[cx, 0.35, cz]} castShadow>
            <coneGeometry args={[0.12, 0.35, 8]} />
            <meshStandardMaterial color="#EA580C" />
          </mesh>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* LAYER 2: CENTRAL SHEAR CORE & MONOLITHIC ELEVATOR SHAFT               */}
      {/* ===================================================================== */}
      <group position={[0, -exp * 0.4, 0]}>
        <mesh
          position={[0, 1.0 + fCore * 1.5, 0]}
          scale={[1, fCore, 1]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.6, 3.8, 1.6]} />
          <meshStandardMaterial color={shearCoreMat} roughness={0.6} metalness={0.2} />
        </mesh>
        {/* Elevator Door Voids */}
        <mesh position={[0, 1.0 + fCore * 1.5, 0.81]}>
          <boxGeometry args={[0.6, 3.4 * fCore, 0.05]} />
          <meshStandardMaterial color="#1E293B" metalness={0.9} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 3: GROUND FLOOR COLUMNS, MASONRY & STAIRCASE                    */}
      {/* ===================================================================== */}
      <group position={[0, exp * 0.4, 0]}>
        {/* 6 Concrete Columns */}
        {[
          [-1.4, -1.2],
          [0, -1.2],
          [1.4, -1.2],
          [-1.4, 0.8],
          [0, 0.8],
          [1.4, 0.8],
        ].map(([cx, cz], i) => (
          <mesh
            key={`col-gf-${i}`}
            position={[cx, 0.9 * fGF, cz]}
            scale={[1, fGF, 1]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.32, 1.8, 0.32]} />
            <meshStandardMaterial color={concreteMat} roughness={0.7} metalness={0.15} />
          </mesh>
        ))}

        {/* Infill Brick Walls */}
        <mesh position={[1.4, 0.9 * fGF, -0.2]} scale={[1, fGF, 1]} castShadow>
          <boxGeometry args={[0.22, 1.78, 1.8]} />
          <meshStandardMaterial color={brickMat} roughness={0.95} />
        </mesh>
        <mesh position={[-0.7, 0.9 * fGF, -1.2]} scale={[1, fGF, 1]} castShadow>
          <boxGeometry args={[1.2, 1.78, 0.22]} />
          <meshStandardMaterial color={brickMat} roughness={0.95} />
        </mesh>

        {/* Concrete Staircase */}
        <group position={[-0.7, 0.2, -0.1]}>
          {[0, 1, 2, 3, 4, 5].map((step) => (
            <mesh key={`stair-${step}`} position={[0, step * 0.25 * fGF, step * 0.22]} castShadow>
              <boxGeometry args={[0.8, 0.25, 0.26]} />
              <meshStandardMaterial color={concreteMat} roughness={0.7} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 4: 1ST FLOOR SLAB, SCAFFOLDING & TIMBER FORMWORK                */}
      {/* ===================================================================== */}
      <group position={[0, exp * 1.2, 0]}>
        {/* 1st Floor Slab */}
        <mesh position={[0, 1.95, -0.2]} scale={[1, fF1, 1]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.2, 2.8]} />
          <meshStandardMaterial color={concreteMat} roughness={0.7} metalness={0.15} />
        </mesh>

        {/* Timber Formwork Props */}
        {[-1.4, -0.7, 0, 0.7, 1.4].map((px) => (
          <group key={`prop-${px}`} position={[px, 1.0, 1.25]}>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 1.75, 6]} />
              <meshStandardMaterial color={timberMat} roughness={0.8} />
            </mesh>
          </group>
        ))}

        {/* 1st Floor Columns */}
        {[
          [-1.4, -1.2],
          [0, -1.2],
          [1.4, -1.2],
          [-1.4, 0.8],
          [0, 0.8],
          [1.4, 0.8],
        ].map(([cx, cz], i) => (
          <mesh
            key={`col-f1-${i}`}
            position={[cx, 2.85 * fF1, cz]}
            scale={[1, fF1, 1]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.3, 1.7, 0.3]} />
            <meshStandardMaterial color={concreteMat} roughness={0.7} metalness={0.15} />
          </mesh>
        ))}

        {/* External Scaffolding Structure */}
        <group position={[2.1, 1.5, -0.2]}>
          {[-0.6, 0.6].map((sz) =>
            [-0.3, 0.3].map((sx) => (
              <mesh key={`scaff-${sx}-${sz}`} position={[sx, 0.8, sz]}>
                <cylinderGeometry args={[0.02, 0.02, 3.4, 6]} />
                <meshStandardMaterial color="#94A3B8" metalness={0.8} />
              </mesh>
            ))
          )}
          {[0.4, 1.6, 2.8].map((sy) => (
            <mesh key={`scaff-deck-${sy}`} position={[0, sy, 0]}>
              <boxGeometry args={[0.6, 0.04, 1.3]} />
              <meshStandardMaterial color={timberMat} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 5: 4D MEP CONDUITS, AIR DUCTS & HYDRAULIC RISERS                */}
      {/* ===================================================================== */}
      <group position={[0, exp * 2.0, 0]} scale={[1, fMEP, 1]}>
        {/* Blue Air Ducts */}
        <mesh position={[0.7, 2.2, -0.2]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 3.2, 8]} />
          <meshStandardMaterial color="#0284C7" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Green Water Risers */}
        <mesh position={[-0.7, 2.2, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.6, 8]} />
          <meshStandardMaterial color="#059669" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Amber Electric Busway */}
        <mesh position={[0, 2.2, 0.6]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 3.2, 8]} />
          <meshStandardMaterial color="#D97706" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 6: TOP ROOF DECK, FORMWORK BOARDS & STARTER REBAR               */}
      {/* ===================================================================== */}
      <group position={[0, exp * 2.8, 0]}>
        <mesh position={[0, 3.8, -0.2]} scale={[1, fF1, 1]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.18, 2.8]} />
          <meshStandardMaterial color={concreteMat} roughness={0.7} metalness={0.15} />
        </mesh>
        {/* Timber Formwork Surrounding Deck */}
        <mesh position={[0, 3.92, 1.2]}>
          <boxGeometry args={[3.64, 0.16, 0.06]} />
          <meshStandardMaterial color={timberMat} />
        </mesh>
        <mesh position={[0, 3.92, -1.6]}>
          <boxGeometry args={[3.64, 0.16, 0.06]} />
          <meshStandardMaterial color={timberMat} />
        </mesh>
        {/* Starter Rebar Pins */}
        {[
          [-1.4, -1.2],
          [0, -1.2],
          [1.4, -1.2],
          [-1.4, 0.8],
          [0, 0.8],
          [1.4, 0.8],
        ].map(([cx, cz], ci) => (
          <group key={`rebar-top-${ci}`} position={[cx, 4.25, cz]}>
            {[-0.08, 0.08].map((rx) =>
              [-0.08, 0.08].map((rz) => (
                <mesh key={`bar-${rx}-${rz}`} position={[rx, 0, rz]}>
                  <cylinderGeometry args={[0.012, 0.012, 0.7, 4]} />
                  <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
                </mesh>
              ))
            )}
          </group>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* LAYER 7: UNITIZED GLASS CURTAIN WALL (DYNAMIC FACADE APPARITION)       */}
      {/* ===================================================================== */}
      <group position={[0, exp * 3.4, 0]} scale={[1, fFacade, 1]}>
        <mesh position={[0, 2.2, -0.2]}>
          <boxGeometry args={[3.7, 3.6, 2.9]} />
          <meshPhysicalMaterial
            color={isLight ? '#7FB3D5' : '#38BDF8'}
            transmission={0.88}
            opacity={0.55}
            transparent
            roughness={0.06}
            metalness={0.1}
            ior={1.5}
          />
        </mesh>
        {/* Aluminum Mullions */}
        <mesh position={[0, 2.2, -0.2]}>
          <boxGeometry args={[3.72, 3.62, 2.92]} />
          <meshStandardMaterial color="#1E293B" wireframe transparent opacity={0.3} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* LAYER 8: TOWER CRANE, HOISTED PAYLOAD & CHARACTERS                    */}
      {/* ===================================================================== */}
      <group position={[0, exp * 4.0, 0]}>
        {/* Lattice Tower Crane */}
        <group position={[2.8, 0.2, -2.4]} scale={[1, fCrane, 1]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[1.2, 0.4, 1.2]} />
            <meshStandardMaterial color="#374151" metalness={0.8} />
          </mesh>
          <mesh position={[0, 3.4, 0]} castShadow>
            <boxGeometry args={[0.45, 6.0, 0.45]} />
            <meshStandardMaterial color={craneYellow} metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Revolving Jib */}
          <group ref={craneJibRef} position={[0, 6.4, 0]}>
            <mesh position={[-0.35, -0.2, 0.2]}>
              <boxGeometry args={[0.35, 0.45, 0.35]} />
              <meshPhysicalMaterial color="#93C5FD" transmission={0.8} transparent opacity={0.7} />
            </mesh>
            <mesh position={[1.1, 0.1, 0]}>
              <boxGeometry args={[1.8, 0.25, 0.25]} />
              <meshStandardMaterial color={craneYellow} metalness={0.8} />
            </mesh>
            <mesh position={[1.6, 0.25, 0]} castShadow>
              <boxGeometry args={[0.7, 0.45, 0.4]} />
              <meshStandardMaterial color="#4B5563" roughness={0.9} />
            </mesh>
            <mesh position={[-2.4, 0.1, 0]}>
              <boxGeometry args={[4.4, 0.25, 0.25]} />
              <meshStandardMaterial color={craneYellow} metalness={0.8} />
            </mesh>
            {/* Hoist & Load */}
            <group ref={craneHoistRef} position={[-2.4, 0, 0]}>
              <mesh position={[0, -1.2, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 2.2, 4]} />
                <meshStandardMaterial color="#9CA3AF" metalness={0.9} />
              </mesh>
              <mesh position={[0, -2.4, 0]} castShadow>
                <boxGeometry args={[1.1, 0.25, 0.8]} />
                <meshStandardMaterial color="#D1D5DB" roughness={0.7} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Construction Workers (3D Stylized Figurines) */}
        {[
          { pos: [-1.2, 0.2, 2.4] as [number, number, number], rot: -0.6 }, // Desk
          { pos: [0.2, 0.2, 1.4] as [number, number, number], rot: 0.2 }, // Ground surveyor
          { pos: [0.5, 2.05, 0.4] as [number, number, number], rot: -1.2 }, // 1st floor
          { pos: [-0.8, 3.9, 0.2] as [number, number, number], rot: 0.8 }, // Top deck
        ].map((w, wi) => (
          <group key={`worker-${wi}`} position={w.pos} rotation={[0, w.rot, 0]}>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.07, 0.08, 0.44, 8]} />
              <meshStandardMaterial color="#1E3A8A" />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.32, 8]} />
              <meshStandardMaterial color="#EA580C" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.72, 0]}>
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshStandardMaterial color="#FDBA74" />
            </mesh>
            <mesh position={[0, 0.78, 0]}>
              <sphereGeometry args={[0.09, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color={craneYellow} metalness={0.3} />
            </mesh>
          </group>
        ))}

        {/* 4 Floating Low-Poly Clouds */}
        <group ref={cloudsRef}>
          {[
            [-3.6, 5.2, -2.8, 1.1],
            [3.8, 4.4, 2.2, 0.9],
            [-4.2, 3.2, 2.6, 0.8],
            [4.2, 6.2, -1.8, 1.2],
          ].map(([cx, cy, cz, scale], ci) => (
            <group key={`cloud-${ci}`} position={[cx, cy, cz]} scale={[scale, scale * 0.7, scale]}>
              <mesh castShadow>
                <sphereGeometry args={[0.6, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.88} />
              </mesh>
              <mesh position={[0.4, 0.1, 0]} castShadow>
                <sphereGeometry args={[0.45, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.88} />
              </mesh>
              <mesh position={[-0.4, -0.05, 0]} castShadow>
                <sphereGeometry args={[0.5, 8, 8]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.88} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ===================================================================== */}
      {/* 3D LIGHTING STUDIO                                                    */}
      {/* ===================================================================== */}
      <ambientLight intensity={isLight ? 1.1 : 0.65} />
      <directionalLight position={[10, 18, 12]} intensity={isLight ? 1.9 : 1.5} castShadow />
      <directionalLight position={[-10, 8, -8]} intensity={isLight ? 0.7 : 0.5} color={isLight ? '#FEF3C7' : '#C8A96B'} />
      <pointLight position={[0, 4, 3]} intensity={0.9} color="#FBBF24" />
      <pointLight position={[-3, 1, -2]} intensity={0.6} color="#3B82F6" />
    </group>
  );
}
