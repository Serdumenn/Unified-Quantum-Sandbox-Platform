import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { DensityHeatmapRenderData } from '@uqsp/shared-schema';

interface WaveVolume3DProps {
  data: DensityHeatmapRenderData;
}

export const WaveVolume3D: React.FC<WaveVolume3DProps> = ({ data }) => {
  const geometry = useMemo(() => {
    if (!data || !data.data) return new THREE.BufferGeometry();

    const points = data.data.length;
    const geo = new THREE.BufferGeometry();

    const vertices = new Float32Array(points * 2 * 3);
    const indices = [];
    const colors = new Float32Array(points * 2 * 3);

    const xMin = data.xRange[0];
    const xMax = data.xRange[1];
    const viewScale = 5.0 / (xMax - xMin);
    const dx = (xMax - xMin) / points;
    const scaleY = 15.0;

    for (let i = 0; i < points; i++) {
      const x = (xMin + i * dx) * viewScale;
      const y = data.data[i] * scaleY;
      const zWidth = 0.5;

      vertices[(i * 2) * 3] = x;
      vertices[(i * 2) * 3 + 1] = y;
      vertices[(i * 2) * 3 + 2] = zWidth;

      vertices[(i * 2 + 1) * 3] = x;
      vertices[(i * 2 + 1) * 3 + 1] = y;
      vertices[(i * 2 + 1) * 3 + 2] = -zWidth;

      const c = new THREE.Color();
      c.setHSL(0.55 - Math.min(y * 0.1, 0.4), 1.0, 0.5 + Math.min(y * 0.1, 0.3));

      colors[(i * 2) * 3] = c.r; colors[(i * 2) * 3 + 1] = c.g; colors[(i * 2) * 3 + 2] = c.b;
      colors[(i * 2 + 1) * 3] = c.r; colors[(i * 2 + 1) * 3 + 1] = c.g; colors[(i * 2 + 1) * 3 + 2] = c.b;

      if (i < points - 1) {
        const v0 = i * 2;
        const v1 = i * 2 + 1;
        const v2 = (i + 1) * 2;
        const v3 = (i + 1) * 2 + 1;

        indices.push(v0, v1, v2);
        indices.push(v1, v3, v2);
        indices.push(v3, v2, v1);
        indices.push(v2, v1, v0);
      }
    }

    geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [data]);

  if (!data || !data.data) return null;

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[10, 0.1, 1.2]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  );
};
