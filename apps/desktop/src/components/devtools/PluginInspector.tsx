import React from 'react';

const knownPlugins = [
  { id: 'uqsp.qubit.core', family: 'finite-hilbert', states: ['statevector', 'density-matrix'], backends: ['worker-ts'] },
  { id: 'uqsp.wave.grid', family: 'wavefunction-grid', states: ['grid-wavefunction'], backends: ['worker-ts'] }
];

export const PluginInspector: React.FC = () => {
  return (
    <div style={{ padding: '15px', color: '#ccc', fontSize: '13px', height: '100%', overflowY: 'auto' }}>
      <h3 style={{ margin: '0 0 15px 0', color: '#fff' }}>Registered Plugin Interfaces</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: '#111', borderRadius: '4px', overflow: 'hidden' }}>
        <thead style={{ background: '#222' }}>
          <tr>
            <th style={{ padding: '8px 12px', borderBottom: '1px solid #444' }}>Plugin ID</th>
            <th style={{ padding: '8px 12px', borderBottom: '1px solid #444' }}>Domain Family</th>
            <th style={{ padding: '8px 12px', borderBottom: '1px solid #444' }}>States Supported</th>
            <th style={{ padding: '8px 12px', borderBottom: '1px solid #444' }}>Backends</th>
          </tr>
        </thead>
        <tbody>
          {knownPlugins.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #222' }}>
              <td style={{ padding: '8px 12px', color: '#60a5fa', fontWeight: 'bold' }}>{p.id}</td>
              <td style={{ padding: '8px 12px', color: '#34d399' }}>{p.family}</td>
              <td style={{ padding: '8px 12px' }}>{p.states.join(', ')}</td>
              <td style={{ padding: '8px 12px', color: '#fbbf24' }}>{p.backends.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
