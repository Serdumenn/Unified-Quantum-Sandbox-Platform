import React, { useEffect, useRef } from 'react';
import { useDiagnosticsStore } from '../../stores/diagnosticsStore';

export const DiagnosticConsole: React.FC = () => {
  const logs = useDiagnosticsStore(state => state.logs);
  const clear = useDiagnosticsStore(state => state.clear);
  const containerRef = useRef<HTMLDivElement>(null);

  const colors = {
    info: '#60a5fa',
    warn: '#fbbf24',
    error: '#ef4444',
    debug: '#9ca3af'
  };

  useEffect(() => {
    if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#000' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 15px', borderBottom: '1px solid #222', background: '#111', flexShrink: 0 }}>
        <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#fff' }}>Runtime Diagnostics</span>
        <button onClick={clear} style={{ background: '#333', border: 'none', color: '#ccc', cursor: 'pointer', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>Clear Logs</button>
      </div>
      <div ref={containerRef} style={{ flex: 1, padding: '10px 15px', overflowY: 'auto', fontSize: '13px', fontFamily: '"Courier New", Courier, monospace' }}>
        {logs.map(log => (
          <div key={log.id} style={{ marginBottom: '6px', borderBottom: '1px solid #1a1a1a', paddingBottom: '4px' }}>
            <span style={{ color: '#555', marginRight: '10px' }}>[{log.timestamp.toLocaleTimeString()}]</span>
            <span style={{ color: '#888', marginRight: '10px', minWidth: '90px', display: 'inline-block' }}>[{log.source}]</span>
            <span style={{ color: colors[log.level] || '#fff' }}>{log.message}</span>
          </div>
        ))}
        {logs.length === 0 && <span style={{ color: '#444' }}>Awaiting explicit environment telemetry events...</span>}
      </div>
    </div>
  );
};
