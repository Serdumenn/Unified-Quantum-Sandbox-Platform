import React from 'react';
import { Html } from '@react-three/drei';
import { useCircuitStore } from '../../../stores/circuitStore';

export const GateContextMenu: React.FC<{ qubitId: string }> = ({ qubitId }) => {
  const addGate = useCircuitStore(state => state.addGate);
  const selectQubit = useCircuitStore(state => state.selectQubit);
  const qubits = useCircuitStore(state => state.qubits);
  
  const applyGate = (e: React.MouseEvent, type: string) => {
    e.stopPropagation();
    addGate(qubitId, type);
  };

  const applyCnot = (e: React.MouseEvent) => {
    e.stopPropagation();
    const otherQubit = qubits.find(q => q.id !== qubitId);
    if (otherQubit) {
       addGate(`${qubitId},${otherQubit.id}`, 'CNOT');
    }
  };

  const closeMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectQubit(null);
  };

  return (
    <Html position={[1.3, 1.3, 0]} center zIndexRange={[100, 0]}>
      <div style={{
        background: 'rgba(15, 15, 20, 0.85)',
        backdropFilter: 'blur(8px)',
        border: '1px solid #3b82f6',
        borderRadius: '8px',
        padding: '10px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        pointerEvents: 'auto',
        minWidth: '120px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
            <span style={{ fontSize: '11px', color: '#a78bfa', fontWeight: 'bold', textTransform: 'uppercase' }}>
            Target: {qubitId}
            </span>
            <button onClick={closeMenu} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '14px', padding: 0 }}>✕</button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
          <button onClick={(e) => applyGate(e, 'H')} style={btnStyle}>H (Hadamard)</button>
          <button onClick={(e) => applyGate(e, 'X')} style={btnStyle}>X (NOT)</button>
          <button onClick={(e) => applyGate(e, 'Y')} style={btnStyle}>Y Gate</button>
          <button onClick={(e) => applyGate(e, 'Z')} style={btnStyle}>Z (Phase)</button>
        </div>
        <button onClick={applyCnot} style={{...btnStyle, gridColumn: 'span 2', background: '#3b82f633', color: '#60a5fa'}}>
          Entangle (CNOT)
        </button>
      </div>
    </Html>
  );
};

const btnStyle: React.CSSProperties = {
  background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px', padding: '6px', fontSize: '11px', cursor: 'pointer', fontWeight: 'bold', transition: 'background 0.2s'
};
