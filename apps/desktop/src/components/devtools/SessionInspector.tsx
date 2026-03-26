import React from 'react';
import { useSimulationStore } from '../../stores/simulationStore';

export const SessionInspector: React.FC = () => {
  const sessions = useSimulationStore(state => state.sessions);
  const activeSessionId = useSimulationStore(state => state.activeSessionId);

  const activeSession = activeSessionId ? sessions[activeSessionId] : null;

  return (
    <div style={{ padding: '15px', color: '#ccc', fontSize: '13px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#fff', flexShrink: 0 }}>Active Session Pipeline</h3>
      <div style={{ flex: 1, overflowY: 'auto', background: '#0a0a0a', border: '1px solid #222', borderRadius: '4px', padding: '10px' }}>
        {activeSession ? (
          <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '12px', lineHeight: '1.5', color: '#a78bfa' }}>
            {JSON.stringify(activeSession, null, 2)}
          </pre>
        ) : (
          <div style={{ color: '#888', fontStyle: 'italic', display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
            Awaiting session instantiation...
          </div>
        )}
      </div>
    </div>
  );
};
