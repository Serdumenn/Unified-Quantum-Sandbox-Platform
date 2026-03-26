import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sphere, Line, Text, Edges } from '@react-three/drei';
import { useCircuitStore } from '../../stores/circuitStore';
import { GateContextMenu } from './ui/GateContextMenu';

interface BlochSphereProps {
  theta: number;
  phi: number;
  proxyId?: string;
}

export const BlochSphere: React.FC<BlochSphereProps> = ({ theta, phi, proxyId }) => {
  const meshRef = useRef<THREE.Group>(null);
  const selectedQubit = useCircuitStore(state => state.selectedQubit);
  const selectQubit = useCircuitStore(state => state.selectQubit);
  const [hovered, setHovered] = useState(false);

  const qubitRefId = proxyId?.replace('proxy-', '');
  const isSelected = qubitRefId && selectedQubit === qubitRefId;

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; };
  }, [hovered]);

  const targetVector = new THREE.Vector3(
    Math.sin(theta) * Math.cos(phi),
    Math.cos(theta),
    Math.sin(theta) * Math.sin(phi)
  );

  const [currentVector, setCurrentVector] = useState(targetVector.clone());

  useFrame((_state, delta) => {
    currentVector.lerp(targetVector, 6 * delta);
    setCurrentVector(currentVector.clone());
  });

  const origin = new THREE.Vector3(0, 0, 0);
  const emissiveColor = isSelected ? '#3b82f6' : hovered ? '#4ade80' : '#111111';
  const emissiveIntensity = isSelected ? 0.6 : hovered ? 0.3 : 0;

  return (
    <group ref={meshRef}>
      <Sphere
        args={[1, 32, 32]}
        onClick={(e) => {
          e.stopPropagation();
          if (qubitRefId) selectQubit(isSelected ? null : qubitRefId);
        }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      >
        <meshStandardMaterial
          color="#222"
          transparent
          opacity={0.85}
          roughness={0.2}
          metalness={0.8}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
        />
        <Edges scale={1} threshold={15} color={isSelected ? '#60a5fa' : '#333'} />
      </Sphere>

      <Line points={[[-1.2, 0, 0], [1.2, 0, 0]]} color="#ef4444" lineWidth={1} transparent opacity={0.5} />
      <Text position={[1.4, 0, 0]} fontSize={0.15} color="#ef4444">X</Text>

      <Line points={[[0, -1.2, 0], [0, 1.2, 0]]} color="#3b82f6" lineWidth={1} transparent opacity={0.5} />
      <Text position={[0, 1.4, 0]} fontSize={0.15} color="#3b82f6">|0&gt;</Text>
      <Text position={[0, -1.4, 0]} fontSize={0.15} color="#3b82f6">|1&gt;</Text>

      <Line points={[[0, 0, -1.2], [0, 0, 1.2]]} color="#10b981" lineWidth={1} transparent opacity={0.5} />
      <Text position={[0, 0, 1.4]} fontSize={0.15} color="#10b981">Y</Text>

      <Line points={[origin, currentVector]} color="#ffffff" lineWidth={3.5} />
      <Sphere args={[0.07, 16, 16]} position={currentVector}>
        <meshBasicMaterial color="#ffffff" />
      </Sphere>

      {isSelected && qubitRefId && (
        <GateContextMenu qubitId={qubitRefId} />
      )}
    </group>
  );
};
