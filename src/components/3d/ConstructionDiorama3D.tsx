'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';

interface ConstructionDiorama3DProps {
  explosionFactor?: number; // 0 (assembled) to 1 (fully exploded)
  activeLayer?: number | null; // null for all, or 0 to 6
  scrollProgress?: number; // 0 to 1 for scroll-based construction morphing
  mousePos?: { x: number; y: number };
  autoRotate?: boolean;
}

// ----------------------------------------------------------------------------
// 1. FLOATING GEOLOGICAL ISLAND & EXCAVATION (Layer 0)
// ----------------------------------------------------------------------------
function IslandSubstructure({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const earthColor = isLight ? '#C49A6C' : '#8A5D3B';
  const rockColor = isLight ? '#9E9E96' : '#3E3E3C';
  const slabColor = isLight ? '#EAEAE4' : '#D0D0C8';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Upper Concrete Foundation Slab */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.5, 0.4, 8.5]} />
        <meshStandardMaterial color={slabColor} roughness={0.7} metalness={0.1} transparent opacity={opacity} />
      </mesh>

      {/* Earth & Geological Strata Cross-Section (Middle layer) */}
      <mesh position={[0, -0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.2, 0.5, 8.2]} />
        <meshStandardMaterial color={earthColor} roughness={0.9} metalness={0.05} transparent opacity={opacity} />
      </mesh>

      {/* Bedrock / Dark Stone Underside (Bottom stepped chunk) */}
      <mesh position={[0, -0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 0.45, 7.4]} />
        <meshStandardMaterial color={rockColor} roughness={0.95} metalness={0.1} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, -1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 0.35, 6.2]} />
        <meshStandardMaterial color={rockColor} roughness={0.95} metalness={0.1} transparent opacity={opacity} />
      </mesh>

      {/* Excavated Soil Terrace on Rear-Left */}
      <mesh position={[-2.8, 0.3, -2.2]} rotation={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.3, 2.6]} />
        <meshStandardMaterial color={earthColor} roughness={0.9} metalness={0.05} transparent opacity={opacity} />
      </mesh>
      <mesh position={[-2.4, 0.55, -2.0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 1.4, 0.3, 8]} />
        <meshStandardMaterial color={earthColor} roughness={0.9} metalness={0.05} transparent opacity={opacity} />
      </mesh>

      {/* Safety Perimeter Wire Fence along boundary */}
      <group position={[-4.5, 0.4, -2.2]}>
        {[-1.2, 0, 1.2].map((z) => (
          <mesh key={`post-${z}`} position={[0, 0.2, z]}>
            <cylinderGeometry args={[0.02, 0.02, 0.8, 6]} />
            <meshStandardMaterial color="#888888" metalness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 2.5, 4]} />
          <meshStandardMaterial color="#AAAAAA" />
        </mesh>
      </group>

      {/* Small Decorative Trees on Site Boundary */}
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
  );
}

// ----------------------------------------------------------------------------
// 2. SITE SETUP, HEAVY EQUIPMENT & MATERIALS (Layer 1)
// ----------------------------------------------------------------------------
function SiteEquipmentAndMaterials({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const mixerRef = useRef<THREE.Group>(null);
  const excavatorArmRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mixerRef.current) {
      mixerRef.current.rotation.x = t * 1.5;
    }
    if (excavatorArmRef.current) {
      excavatorArmRef.current.rotation.z = Math.sin(t * 0.8) * 0.15 - 0.2;
    }
  });

  const yellowMat = isLight ? '#E5A00D' : '#F59E0B';
  const blueContainer = '#1E3A8A';
  const brickRed = '#B91C1C';
  const rebarSteel = '#4B5563';

  return (
    <group position={[0, yOffset, 0]}>
      {/* 1. Yellow Hydraulic Excavator on Soil Mound */}
      <group position={[-2.6, 0.4, -1.8]} rotation={[0, 0.5, 0]}>
        {/* Rubber Tracks */}
        <mesh position={[-0.4, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.6]} />
          <meshStandardMaterial color="#1E1E1E" roughness={0.9} />
        </mesh>
        <mesh position={[0.4, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.6]} />
          <meshStandardMaterial color="#1E1E1E" roughness={0.9} />
        </mesh>
        {/* Revolving Upper Cab */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1.0, 0.5, 1.2]} />
          <meshStandardMaterial color={yellowMat} metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Glass Cab Window */}
        <mesh position={[0.25, 0.55, 0.3]}>
          <boxGeometry args={[0.45, 0.35, 0.55]} />
          <meshPhysicalMaterial color="#60A5FA" transmission={0.7} transparent opacity={0.6} roughness={0.1} />
        </mesh>
        {/* Articulated Boom, Arm and Bucket */}
        <group position={[-0.2, 0.5, 0.6]}>
          <mesh position={[0, 0.5, 0.4]} rotation={[0.4, 0, 0]} castShadow>
            <boxGeometry args={[0.15, 1.1, 0.18]} />
            <meshStandardMaterial color={yellowMat} metalness={0.7} />
          </mesh>
          <group ref={excavatorArmRef} position={[0, 1.0, 0.8]}>
            <mesh position={[0, 0.4, 0.3]} rotation={[-0.6, 0, 0]} castShadow>
              <boxGeometry args={[0.12, 0.9, 0.14]} />
              <meshStandardMaterial color={yellowMat} metalness={0.7} />
            </mesh>
            {/* Excavator Bucket */}
            <mesh position={[0, 0.8, 0.6]} rotation={[-0.2, 0, 0]} castShadow>
              <boxGeometry args={[0.35, 0.35, 0.4]} />
              <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.4} />
            </mesh>
          </group>
        </group>
      </group>

      {/* 2. Blue Prefab Site Office Cabin Container */}
      <group position={[3.2, 0.2, 1.2]} rotation={[0, -0.1, 0]}>
        <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.4, 2.4]} />
          <meshStandardMaterial color={blueContainer} metalness={0.4} roughness={0.5} />
        </mesh>
        {/* White Corner Trim Frame */}
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[1.62, 1.42, 2.42]} />
          <meshStandardMaterial color="#FFFFFF" wireframe transparent opacity={0.3} />
        </mesh>
        {/* Office Window with White Frame */}
        <mesh position={[-0.81, 0.8, 0]}>
          <boxGeometry args={[0.02, 0.5, 0.8]} />
          <meshStandardMaterial color="#E2E8F0" />
        </mesh>
      </group>

      {/* 3. Blueprints Desk with Rolled Plans & Large Yellow Hardhat */}
      <group position={[-1.8, 0.2, 2.4]} rotation={[0, 0.15, 0]}>
        {/* Wooden Trestle Legs */}
        <mesh position={[-0.6, 0.35, 0]}>
          <boxGeometry args={[0.08, 0.7, 0.7]} />
          <meshStandardMaterial color="#D97706" roughness={0.8} />
        </mesh>
        <mesh position={[0.6, 0.35, 0]}>
          <boxGeometry args={[0.08, 0.7, 0.7]} />
          <meshStandardMaterial color="#D97706" roughness={0.8} />
        </mesh>
        {/* Table Top Board */}
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[1.6, 0.05, 0.9]} />
          <meshStandardMaterial color="#FBBF24" roughness={0.7} />
        </mesh>
        {/* Unfolded Blueprint Drawing Sheet */}
        <mesh position={[0, 0.76, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.2, 0.7]} />
          <meshStandardMaterial color="#DBEAFE" roughness={0.3} />
        </mesh>
        {/* Rolled Blueprint Tubes on Ground */}
        <mesh position={[-1.0, 0.1, 0.4]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
          <meshStandardMaterial color="#E0E7FF" />
        </mesh>
        <mesh position={[-1.0, 0.22, 0.4]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.85, 12]} />
          <meshStandardMaterial color="#BFDBFE" />
        </mesh>
        {/* Giant Yellow Safety Hardhat on Desk */}
        <mesh position={[-0.3, 0.85, 0.1]} castShadow>
          <sphereGeometry args={[0.22, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={yellowMat} metalness={0.3} roughness={0.2} />
        </mesh>
        <mesh position={[-0.3, 0.85, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.2, 0.28, 16]} />
          <meshStandardMaterial color={yellowMat} />
        </mesh>
        {/* Tape Measure Tool */}
        <mesh position={[0.4, 0.78, 0.2]} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial color="#1E1E1E" />
        </mesh>
      </group>

      {/* 4. Steel Rebar Bundles laying horizontally */}
      <group position={[-0.5, 0.25, 2.8]} rotation={[0, 0.2, 0]}>
        {[-0.08, 0, 0.08].map((y, yi) =>
          [-0.1, 0, 0.1].map((z, zi) => (
            <mesh key={`rebar-${yi}-${zi}`} position={[0, y + 0.1, z]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.02, 0.02, 2.2, 6]} />
              <meshStandardMaterial color={rebarSteel} metalness={0.9} roughness={0.3} />
            </mesh>
          ))
        )}
      </group>

      {/* 5. Pallets of Concrete Blocks & Red Bricks */}
      <group position={[0.8, 0.2, 2.4]}>
        {/* Cinder Blocks Palette */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[0.8, 0.5, 0.8]} />
          <meshStandardMaterial color="#9CA3AF" roughness={0.9} />
        </mesh>
        {/* Red Bricks Stack */}
        <mesh position={[1.0, 0.35, 0.2]} castShadow>
          <boxGeometry args={[0.9, 0.7, 0.7]} />
          <meshStandardMaterial color={brickRed} roughness={0.95} />
        </mesh>
      </group>

      {/* 6. Rotating Yellow Cement Mixer */}
      <group position={[1.4, 0.2, 0.8]} rotation={[0, -0.6, 0]}>
        {/* Frame & Wheels */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.1, 0.5, 0.6]} />
          <meshStandardMaterial color="#1F2937" />
        </mesh>
        {/* Rotating Mixer Drum */}
        <group ref={mixerRef} position={[0, 0.6, 0]} rotation={[0, 0, 0.4]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.35, 0.45, 0.7, 12]} />
            <meshStandardMaterial color={yellowMat} metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* 7. Orange Traffic Cones & Wheelbarrow */}
      {[[2.2, 2.6], [3.2, 3.2], [-0.5, 3.6]].map(([cx, cz], ci) => (
        <mesh key={`cone-${ci}`} position={[cx, 0.35, cz]} castShadow>
          <coneGeometry args={[0.12, 0.35, 8]} />
          <meshStandardMaterial color="#EA580C" />
        </mesh>
      ))}
      {/* Wheelbarrow */}
      <mesh position={[0.2, 0.32, 2.9]} rotation={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[0.35, 0.25, 0.5]} />
        <meshStandardMaterial color="#475569" metalness={0.8} />
      </mesh>
    </group>
  );
}

// ----------------------------------------------------------------------------
// 3. GROUND FLOOR CONCRETE COLUMNS, MASONRY & STAIRCASE (Layer 2)
// ----------------------------------------------------------------------------
function GroundFloorStructure({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const concColor = isLight ? '#EAEAE4' : '#C4C4BC';
  const brickColor = '#B91C1C';

  return (
    <group position={[0, yOffset, 0]}>
      {/* 6 Heavy Reinforced Concrete Columns */}
      {[
        [-1.4, -1.2],
        [0, -1.2],
        [1.4, -1.2],
        [-1.4, 0.8],
        [0, 0.8],
        [1.4, 0.8],
      ].map(([cx, cz], i) => (
        <mesh key={`gf-col-${i}`} position={[cx, 1.0, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 1.8, 0.32]} />
          <meshStandardMaterial color={concColor} roughness={0.7} metalness={0.15} transparent opacity={opacity} />
        </mesh>
      ))}

      {/* Red Brick Masonry Infill Walls (Partial) */}
      <mesh position={[1.4, 1.0, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 1.78, 1.8]} />
        <meshStandardMaterial color={brickColor} roughness={0.95} transparent opacity={opacity} />
      </mesh>
      <mesh position={[-0.7, 1.0, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 1.78, 0.22]} />
        <meshStandardMaterial color={brickColor} roughness={0.95} transparent opacity={opacity} />
      </mesh>

      {/* Ascending Interior Concrete Staircase Flight */}
      <group position={[-0.7, 0.2, -0.1]}>
        {[0, 1, 2, 3, 4, 5].map((step) => (
          <mesh key={`stair-${step}`} position={[0, step * 0.25, step * 0.22]} castShadow>
            <boxGeometry args={[0.8, 0.25, 0.26]} />
            <meshStandardMaterial color={concColor} roughness={0.7} transparent opacity={opacity} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ----------------------------------------------------------------------------
// 4. 1ST FLOOR SLAB, WOODEN FORMWORK & SCAFFOLDING (Layer 3)
// ----------------------------------------------------------------------------
function FirstFloorAndScaffolding({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const concColor = isLight ? '#EAEAE4' : '#C4C4BC';
  const timberColor = '#D97706';
  const scaffoldColor = '#94A3B8';

  return (
    <group position={[0, yOffset, 0]}>
      {/* 1st Floor Concrete Slab */}
      <mesh position={[0, 1.95, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.2, 2.8]} />
        <meshStandardMaterial color={concColor} roughness={0.7} metalness={0.15} transparent opacity={opacity} />
      </mesh>

      {/* Yellow/Orange Timber Formwork Support Props under slab edge */}
      {[-1.4, -0.7, 0, 0.7, 1.4].map((px) => (
        <group key={`prop-${px}`} position={[px, 1.0, 1.25]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 1.75, 6]} />
            <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
          </mesh>
        </group>
      ))}
      {/* Horizontal Timber Header Beams */}
      <mesh position={[0, 1.82, 1.25]}>
        <boxGeometry args={[3.4, 0.1, 0.12]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
      </mesh>

      {/* 1st Floor Columns */}
      {[
        [-1.4, -1.2],
        [0, -1.2],
        [1.4, -1.2],
        [-1.4, 0.8],
        [0, 0.8],
        [1.4, 0.8],
      ].map(([cx, cz], i) => (
        <mesh key={`f1-col-${i}`} position={[cx, 2.9, cz]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 1.7, 0.3]} />
          <meshStandardMaterial color={concColor} roughness={0.7} metalness={0.15} transparent opacity={opacity} />
        </mesh>
      ))}

      {/* External Steel Scaffolding on the Right Side with Wooden Walkways */}
      <group position={[2.1, 1.5, -0.2]}>
        {/* Vertical Scaffolding Tubes */}
        {[-0.6, 0.6].map((sz) =>
          [-0.3, 0.3].map((sx) => (
            <mesh key={`scaff-post-${sx}-${sz}`} position={[sx, 0.8, sz]}>
              <cylinderGeometry args={[0.02, 0.02, 3.4, 6]} />
              <meshStandardMaterial color={scaffoldColor} metalness={0.8} roughness={0.2} transparent opacity={opacity} />
            </mesh>
          ))
        )}
        {/* Horizontal Scaffold Platforms */}
        {[0.4, 1.6, 2.8].map((sy) => (
          <group key={`scaff-level-${sy}`} position={[0, sy, 0]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.6, 0.04, 1.3]} />
              <meshStandardMaterial color={timberColor} roughness={0.9} transparent opacity={opacity} />
            </mesh>
            {/* Safety Handrail */}
            <mesh position={[0.3, 0.4, 0]}>
              <boxGeometry args={[0.02, 0.02, 1.3]} />
              <meshStandardMaterial color={scaffoldColor} metalness={0.8} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

// ----------------------------------------------------------------------------
// 5. TOP ROOF DECK, FORMWORK & REBAR STARTER CAGES (Layer 4)
// ----------------------------------------------------------------------------
function TopDeckAndRebar({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const concColor = isLight ? '#EAEAE4' : '#C4C4BC';
  const timberColor = '#D97706';
  const rebarSteel = '#4B5563';

  return (
    <group position={[0, yOffset, 0]}>
      {/* Top Floor Slab */}
      <mesh position={[0, 3.8, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.18, 2.8]} />
        <meshStandardMaterial color={concColor} roughness={0.7} metalness={0.15} transparent opacity={opacity} />
      </mesh>

      {/* Timber Edge Formwork Boards surrounding top slab */}
      <mesh position={[0, 3.92, 1.2]}>
        <boxGeometry args={[3.64, 0.16, 0.06]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, 3.92, -1.6]}>
        <boxGeometry args={[3.64, 0.16, 0.06]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
      </mesh>
      <mesh position={[-1.8, 3.92, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[2.84, 0.16, 0.06]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
      </mesh>
      <mesh position={[1.8, 3.92, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[2.84, 0.16, 0.06]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} transparent opacity={opacity} />
      </mesh>

      {/* Vertical Steel Rebar Starter Pins sticking out of Column Tops */}
      {[
        [-1.4, -1.2],
        [0, -1.2],
        [1.4, -1.2],
        [-1.4, 0.8],
        [0, 0.8],
        [1.4, 0.8],
      ].map(([cx, cz], ci) => (
        <group key={`rebar-cage-${ci}`} position={[cx, 4.25, cz]}>
          {[-0.08, 0.08].map((rx) =>
            [-0.08, 0.08].map((rz) => (
              <mesh key={`bar-${rx}-${rz}`} position={[rx, 0, rz]}>
                <cylinderGeometry args={[0.012, 0.012, 0.7, 4]} />
                <meshStandardMaterial color={rebarSteel} metalness={0.9} roughness={0.2} transparent opacity={opacity} />
              </mesh>
            ))
          )}
        </group>
      ))}
    </group>
  );
}

// ----------------------------------------------------------------------------
// 6. ANIMATED TOWER CRANE & HOISTED PAYLOAD (Layer 5)
// ----------------------------------------------------------------------------
function AnimatedTowerCrane({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const craneJibRef = useRef<THREE.Group>(null);
  const hoistRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (craneJibRef.current) {
      craneJibRef.current.rotation.y = Math.sin(t * 0.35) * 0.45 - 0.2;
    }
    if (hoistRef.current) {
      hoistRef.current.position.y = Math.sin(t * 0.7) * 0.4 - 0.2;
    }
  });

  const craneYellow = isLight ? '#E5A00D' : '#F59E0B';
  const cableColor = '#9CA3AF';

  return (
    <group position={[2.8, yOffset + 0.2, -2.4]}>
      {/* Crane Foundation Base Anchored on Island */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.2, 0.4, 1.2]} />
        <meshStandardMaterial color="#374151" metalness={0.8} />
      </mesh>

      {/* Main Vertical Lattice Tower Mast */}
      <mesh position={[0, 3.4, 0]} castShadow>
        <boxGeometry args={[0.45, 6.0, 0.45]} />
        <meshStandardMaterial color={craneYellow} metalness={0.8} roughness={0.2} transparent opacity={opacity} />
      </mesh>
      {/* Lattice Strut Wireframe Overlay */}
      <mesh position={[0, 3.4, 0]}>
        <boxGeometry args={[0.47, 6.02, 0.47]} />
        <meshStandardMaterial color="#111111" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Revolving Upper Crane Section (Jib, Cab, Hoist) */}
      <group ref={craneJibRef} position={[0, 6.4, 0]}>
        {/* Operator Glass Cab */}
        <mesh position={[-0.35, -0.2, 0.2]}>
          <boxGeometry args={[0.35, 0.45, 0.35]} />
          <meshPhysicalMaterial color="#93C5FD" transmission={0.8} transparent opacity={0.7} />
        </mesh>

        {/* Counter-Jib with Heavy Concrete Counterweights */}
        <mesh position={[1.1, 0.1, 0]}>
          <boxGeometry args={[1.8, 0.25, 0.25]} />
          <meshStandardMaterial color={craneYellow} metalness={0.8} />
        </mesh>
        <mesh position={[1.6, 0.25, 0]} castShadow>
          <boxGeometry args={[0.7, 0.45, 0.4]} />
          <meshStandardMaterial color="#4B5563" roughness={0.9} />
        </mesh>

        {/* Long Working Jib extending over the building */}
        <mesh position={[-2.4, 0.1, 0]}>
          <boxGeometry args={[4.4, 0.25, 0.25]} />
          <meshStandardMaterial color={craneYellow} metalness={0.8} />
        </mesh>

        {/* Apex Tower Peak & Tie Cables */}
        <mesh position={[0, 0.7, 0]}>
          <coneGeometry args={[0.2, 1.2, 4]} />
          <meshStandardMaterial color={craneYellow} metalness={0.8} />
        </mesh>

        {/* Hoist Trolley & Steel Suspension Cables */}
        <group ref={hoistRef} position={[-2.4, 0, 0]}>
          {/* Trolley Box */}
          <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[0.3, 0.12, 0.3]} />
            <meshStandardMaterial color="#1F2937" />
          </mesh>
          {/* Steel Cable */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 2.2, 4]} />
            <meshStandardMaterial color={cableColor} metalness={0.9} />
          </mesh>
          {/* Lifting Hook & Hoisted Payload (Concrete Slabs / Formwork pallet) */}
          <group position={[0, -2.4, 0]}>
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[1.1, 0.25, 0.8]} />
              <meshStandardMaterial color="#D1D5DB" roughness={0.7} metalness={0.1} />
            </mesh>
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[1.05, 0.06, 0.75]} />
              <meshStandardMaterial color="#D97706" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

// ----------------------------------------------------------------------------
// 7. CONSTRUCTION CHARACTERS & FLOATING CLOUDS (Layer 6)
// ----------------------------------------------------------------------------
function WorkersAndAtmosphere({
  yOffset,
  opacity,
  isLight,
}: {
  yOffset: number;
  opacity: number;
  isLight: boolean;
}) {
  const cloudsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (cloudsRef.current) {
      cloudsRef.current.position.y = Math.sin(t * 0.4) * 0.15;
    }
  });

  const workerOrange = '#EA580C';
  const hardhatYellow = isLight ? '#E5A00D' : '#F59E0B';
  const jeansBlue = '#1E3A8A';

  // Helper Worker Figure
  const Worker = ({ pos, rot = 0 }: { pos: [number, number, number]; rot?: number }) => (
    <group position={pos} rotation={[0, rot, 0]}>
      {/* Boots & Legs */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.07, 0.08, 0.44, 8]} />
        <meshStandardMaterial color={jeansBlue} />
      </mesh>
      {/* High-Vis Vest Torso */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.32, 8]} />
        <meshStandardMaterial color={workerOrange} roughness={0.5} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#FDBA74" />
      </mesh>
      {/* Yellow Safety Hardhat */}
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.09, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hardhatYellow} metalness={0.3} />
      </mesh>
    </group>
  );

  return (
    <group position={[0, yOffset, 0]}>
      {/* Worker 1: At Blueprints Table */}
      <Worker pos={[-1.2, 0.2, 2.4]} rot={-0.6} />

      {/* Worker 2: In Front of Ground Floor Surveying with Clipboard */}
      <Worker pos={[0.2, 0.2, 1.4]} rot={0.2} />

      {/* Worker 3: On 1st Floor Slab Checking Formwork */}
      <Worker pos={[0.5, 2.05, 0.4]} rot={-1.2} />

      {/* Worker 4: On Top Roof Deck Signaling the Crane */}
      <Worker pos={[-0.8, 3.9, 0.2]} rot={0.8} />

      {/* 4 Fluffy Floating Low-Poly Stylized Clouds */}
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
              <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
            </mesh>
            <mesh position={[0.4, 0.1, 0]} castShadow>
              <sphereGeometry args={[0.45, 8, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
            </mesh>
            <mesh position={[-0.4, -0.05, 0]} castShadow>
              <sphereGeometry args={[0.5, 8, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.9} transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

// ----------------------------------------------------------------------------
// FULL 3D CONSTRUCTION DIORAMA ROOT
// ----------------------------------------------------------------------------
export function ConstructionDiorama3D({
  explosionFactor = 0,
  activeLayer = null,
  scrollProgress = 0,
  mousePos = { x: 0, y: 0 },
  autoRotate = true,
}: ConstructionDiorama3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Smooth mouse parallax & slow rotation
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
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
    }
  });

  // Calculate vertical separation offsets for each layer based on explosionFactor
  const exp = explosionFactor;
  const getLayerOpacity = (layerIndex: number) => {
    if (activeLayer === null) return 1.0;
    return activeLayer === layerIndex ? 1.0 : 0.15;
  };

  return (
    <group ref={rootRef} position={[0, -0.6, 0]} scale={[0.82, 0.82, 0.82]}>
      {/* Layer 0: Floating Geological Island & Substructure */}
      <IslandSubstructure yOffset={-exp * 1.8} opacity={getLayerOpacity(0)} isLight={isLight} />

      {/* Layer 1: Site Setup, Blueprints Table & Heavy Machinery */}
      <SiteEquipmentAndMaterials yOffset={-exp * 1.0} opacity={getLayerOpacity(1)} isLight={isLight} />

      {/* Layer 2: Ground Floor Concrete Columns & Masonry */}
      <GroundFloorStructure yOffset={-exp * 0.2} opacity={getLayerOpacity(2)} isLight={isLight} />

      {/* Layer 3: 1st Floor Concrete Slab & Scaffolding */}
      <FirstFloorAndScaffolding yOffset={exp * 0.6} opacity={getLayerOpacity(3)} isLight={isLight} />

      {/* Layer 4: Top Roof Deck, Formwork & Rebar Starter Cages */}
      <TopDeckAndRebar yOffset={exp * 1.4} opacity={getLayerOpacity(4)} isLight={isLight} />

      {/* Layer 5: Animated Tower Crane & Suspended Payload */}
      <AnimatedTowerCrane yOffset={exp * 2.2} opacity={getLayerOpacity(5)} isLight={isLight} />

      {/* Layer 6: Construction Characters & Floating Clouds */}
      <WorkersAndAtmosphere yOffset={exp * 3.0} opacity={getLayerOpacity(6)} isLight={isLight} />

      {/* 3D Scene Lighting Studio */}
      <ambientLight intensity={isLight ? 1.1 : 0.65} />
      <directionalLight position={[10, 18, 12]} intensity={isLight ? 1.9 : 1.5} castShadow />
      <directionalLight position={[-10, 8, -8]} intensity={isLight ? 0.7 : 0.5} color={isLight ? '#FEF3C7' : '#C8A96B'} />
      <pointLight position={[0, 4, 3]} intensity={0.9} color="#FBBF24" />
      <pointLight position={[-3, 1, -2]} intensity={0.6} color="#3B82F6" />
    </group>
  );
}
