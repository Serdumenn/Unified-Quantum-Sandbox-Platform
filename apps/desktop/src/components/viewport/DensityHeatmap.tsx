import React, { useRef, useEffect } from 'react';
import type { DensityHeatmapRenderData } from '@uqsp/shared-schema';

interface DensityHeatmapProps {
  data: DensityHeatmapRenderData;
}

export const DensityHeatmap: React.FC<DensityHeatmapProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data || !data.data) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const width = canvasRef.current.width;
    const height = canvasRef.current.height;

    ctx.clearRect(0, 0, width, height);

    const points = data.data.length;
    const barWidth = width / points;

    for (let i = 0; i < points; i++) {
        const val = data.data[i];
        
        // Intensity visualization targeting cool blues natively 
        const maxExpected = Math.max(...data.data);
        const normalized = maxExpected > 0 ? val / maxExpected : 0;
        
        const hue = (1.0 - normalized * 0.8) * 240; 
        const lightness = 10 + (normalized * 50);
        
        ctx.fillStyle = `hsl(${hue}, 100%, ${lightness}%)`;
        ctx.fillRect(i * barWidth, 0, Math.ceil(barWidth), height);
    }
  }, [data]);

  return (
    <div style={{ padding: '12px', backgroundColor: 'rgba(26,26,26,0.85)', backdropFilter: 'blur(10px)', borderRadius: '8px', border: '1px solid #333', minWidth: '350px' }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#ccc', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Wave Density Probability (1D)
      </h3>
      <canvas ref={canvasRef} width={600} height={40} style={{ width: '100%', height: '40px', borderRadius: '4px', display: 'block' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#666', marginTop: '5px', fontFamily: 'monospace' }}>
        <span>x = {data?.xRange?.[0].toFixed(2) || -10}</span>
        <span>x = {data?.xRange?.[1].toFixed(2) || 10}</span>
      </div>
    </div>
  );
};
