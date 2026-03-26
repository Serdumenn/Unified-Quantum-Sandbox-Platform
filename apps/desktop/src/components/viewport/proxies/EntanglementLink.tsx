import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import type { SceneProxy } from '@uqsp/shared-schema';

export const EntanglementLink: React.FC<{ proxy: SceneProxy }> = ({ proxy }) => {
  const points = useMemo(() => {
    const startObj = proxy.visualStyle.customMaterial?.startPos as [number, number, number] || [-2, 0, 0];
    const endObj = proxy.visualStyle.customMaterial?.endPos as [number, number, number] || [2, 0, 0];

    const start = new THREE.Vector3(...startObj);
    const end = new THREE.Vector3(...endObj);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mid.y += (proxy.visualStyle.customMaterial?.arcHeight as number) || 1.5;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(24);
  }, [proxy]);

  return (
    <Line
      points={points}
      color={proxy.visualStyle.color || "#8b5cf6"}
      lineWidth={(proxy.visualStyle.customMaterial?.thickness as number) || 4}
      transparent
      opacity={proxy.visualStyle.opacity || 0.75}
    />
  );
};
