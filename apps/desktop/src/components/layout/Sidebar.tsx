import React from 'react';
import { useWorkspaceStore } from '../../stores/workspaceStore';
import { useCircuitStore } from '../../stores/circuitStore';

export const Sidebar: React.FC = () => {
  const saveWorkspace = useWorkspaceStore(state => state.saveWorkspace);
  const loadWorkspace = useWorkspaceStore(state => state.loadWorkspace);

  const addQubit = useCircuitStore(state => state.addQubit);
  const clearCircuit = useCircuitStore(state => state.clearCircuit);
  const gates = useCircuitStore(state => state.gates);
  const qubits = useCircuitStore(state => state.qubits);

  return (
    <div style={{ width: '280px', backgroundColor: '#18181b', borderRight: '1px solid #333', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', zIndex: 50, position: 'relative' }}>
      
      <h2 style={{ color: '#fff', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Circuit Spawner</h2>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={addQubit} style={{ flex: 1, padding: '10px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
          + Add Qubit
        </button>
        <button onClick={clearCircuit} style={{ padding: '10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
          Clear
        </button>
      </div>

      <div style={{ background: '#0a0a0a', border: '1px solid #222', borderRadius: '4px', padding: '10px', fontSize: '12px', color: '#ccc', minHeight: '120px', maxHeight: '200px', overflowY: 'auto' }}>
        <div style={{ marginBottom: '5px', fontWeight: 'bold' }}>Active Qubits: {qubits.length}</div>
        <div>Applied Gates ({gates.length}):</div>
        {gates.length === 0 && <div style={{ color: '#666', fontStyle: 'italic', marginTop: '5px' }}>Empty timeline...</div>}
        {gates.map((g, i) => (
          <div key={g.id} style={{ padding: '4px', borderBottom: '1px solid #111', color: '#a78bfa' }}>
            [{i+1}] {g.type} on {g.target}
          </div>
        ))}
      </div>

      <hr style={{ borderColor: '#333', width: '100%', margin: '5px 0' }} />

      <h2 style={{ color: '#fff', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Workspace IO</h2>
      
      <button onClick={saveWorkspace} style={{ padding: '10px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
        Save Experiment (.uqsp)
      </button>
      
      <button onClick={loadWorkspace} style={{ padding: '10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
        Load Experiment (.uqsp)
      </button>
      
      <div style={{ marginTop: 'auto', fontSize: '11px', color: '#666', textAlign: 'center' }}>
        UQSP Phase 8<br/>Interactive Sandbox Matrix
      </div>
    </div>
  );
};
