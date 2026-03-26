import React from 'react';
import type { AmplitudeBarData } from '@uqsp/render-2d';

interface AmplitudeBarsProps {
  data: AmplitudeBarData[];
}

export const AmplitudeBars: React.FC<AmplitudeBarsProps> = ({ data }) => {
  return (
    <div style={{ padding: '1rem', backgroundColor: 'rgba(26, 26, 26, 0.85)', backdropFilter: 'blur(10px)', borderRadius: '8px', color: '#fff', minWidth: '220px', border: '1px solid #333' }}>
      <h3 style={{ marginTop: 0, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #444', paddingBottom: '8px', color: '#aaa' }}>
        Amplitude Probabilities
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
        {data.map((bar, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', fontFamily: 'monospace', fontSize: '13px', color: '#ccc' }}>
              |{bar.basisState}⟩
            </div>
            <div style={{ flex: 1, backgroundColor: '#222', height: '14px', borderRadius: '4px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
              <div 
                style={{ 
                  width: `${bar.probability * 100}%`, 
                  height: '100%', 
                  backgroundColor: `hsl(${(bar.phase * 180) / Math.PI}, 70%, 55%)`,
                  transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease-out',
                  boxShadow: '0 0 8px rgba(255,255,255,0.2)'
                }} 
              />
            </div>
            <div style={{ width: '45px', textAlign: 'right', fontSize: '12px', fontFamily: 'monospace', color: '#aaa' }}>
              {(bar.probability * 100).toFixed(1)}%
            </div>
          </div>
        ))}
        {data.length === 0 && <div style={{ opacity: 0.5, fontSize: '13px', fontStyle: 'italic' }}>Awaiting initial state projection...</div>}
      </div>
    </div>
  );
};
