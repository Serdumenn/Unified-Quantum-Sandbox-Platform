import React from 'react';
import { Html } from '@react-three/drei';

export const ProbabilityHistogram: React.FC<{ rawData: any }> = ({ rawData }) => {
  if (!rawData || !rawData.amplitudes) return null;

  const amplitudes: Array<{ basisLabel: string; probability: number }> = rawData.amplitudes;
  const threshold = 0.001;
  const displayBars = amplitudes.length > 16
    ? amplitudes.filter(a => a.probability > threshold)
    : amplitudes;

  return (
    <Html position={[0, 0, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
      <div style={{
        position: 'fixed',
        right: '25px',
        top: '25px',
        width: '320px',
        background: 'rgba(15, 15, 20, 0.85)',
        backdropFilter: 'blur(10px)',
        border: '1px solid #333',
        borderRadius: '8px',
        padding: '15px',
        color: '#fff',
        boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}>
        <h3 style={{ margin: 0, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#a78bfa', borderBottom: '1px solid #333', paddingBottom: '8px', marginBottom: '8px' }}>
          Probability Amplitude Distribution
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '30vh', overflowY: 'auto' }}>
          {displayBars.map((amp) => {
            const percentage = (amp.probability * 100).toFixed(1);
            return (
              <div key={amp.basisLabel} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', fontSize: '11px', fontFamily: 'monospace', color: '#ccc' }}>
                  |{amp.basisLabel}⟩
                </div>
                <div style={{ flex: 1, height: '12px', background: '#222', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${percentage}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>
                <div style={{ width: '45px', fontSize: '11px', textAlign: 'right', fontWeight: 'bold' }}>
                  {percentage}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Html>
  );
};
