import React from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';
import type { SceneProxy } from '@uqsp/shared-schema';

export const MeasurementProbe: React.FC<{ proxy: SceneProxy }> = ({ proxy }) => {
  return (
    <group position={proxy.transform.position} scale={proxy.transform.scale}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial transparent opacity={proxy.visualStyle.opacity || 0.15} color={proxy.visualStyle.color || "#ef4444"} side={THREE.DoubleSide} />
        <Edges scale={1} threshold={15} color={proxy.visualStyle.color || "#ef4444"} />
      </mesh>
    </group>
  );
};
