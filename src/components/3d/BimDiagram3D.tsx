'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BimLayersModel({ activeLayer }: { activeLayer: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Structural Layer (Pillars & Foundation) */}
      <group position={[0, activeLayer === 0 ? 0.3 : 0, 0]}>
        <mesh position={[0, -1, 0]}>
          <boxGeometry args={[3, 0.2, 3]} />
          <meshStandardMaterial color="#222222" roughness={0.8} />
        </mesh>
        {[-1, 1].map((x) =>
          [-1, 1].map((z) => (
            <mesh key={`p-${x}-${z}`} position={[x, 0, z]}>
              <cylinderGeometry args={[0.08, 0.08, 2, 8]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.8} roughness={0.2} />
            </mesh>
          ))
        )}
      </group>

      {/* MEP / Conduits Layer */}
      <group position={[0, activeLayer === 1 ? 0.6 : 0.2, 0]}>
        <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 2.4, 8]} />
          <meshStandardMaterial color="#3B82F6" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 2.4, 8]} />
          <meshStandardMaterial color="#10B981" roughness={0.3} />
        </mesh>
      </group>

      {/* Facade / Envelope Layer */}
      <group position={[0, activeLayer === 2 ? 0.9 : 0.4, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.8, 1.8, 2.8]} />
          <meshPhysicalMaterial
            color="#C8A96B"
            transmission={0.7}
            opacity={0.6}
            transparent
            roughness={0.1}
            metalness={0.1}
          />
        </mesh>
      </group>

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#C8A96B" />
    </group>
  );
}

export function BimDiagram3D({ activeLayer = 0 }: { activeLayer?: number }) {
  return (
    <div className="w-full h-80 relative select-none">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[4, 2.5, 4]} fov={45} />
        <BimLayersModel activeLayer={activeLayer} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
