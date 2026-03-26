import React from 'react';
import { useHistoryStore } from '../../stores/historyStore';
import { useSimulationStore } from '../../stores/simulationStore';
import { useSceneStore } from '../../stores/sceneStore';
import type { Experiment } from '@uqsp/shared-schema';

export const Toolbar: React.FC = () => {
  const undo = useHistoryStore(state => state.undo);
  const redo = useHistoryStore(state => state.redo);
  const undoStack = useHistoryStore(state => state.undoStack);
  const redoStack = useHistoryStore(state => state.redoStack);

  const activeSessionId = useSimulationStore(state => state.activeSessionId);
  const workerStatus = useSimulationStore(state => state.workerStatus);
  const stepSession = useSimulationStore(state => state.stepSession);
  const startSession = useSimulationStore(state => state.startSession);
  
  const clearProxies = useSceneStore(state => state.clearProxies);
  const addProxy = useSceneStore(state => state.addProxy);

  const handleStart = () => {
    const mockExperiment: Experiment = {
      id: crypto.randomUUID(),
      name: "Bell State Generation",
      domainFamily: "finite-hilbert",
      pluginId: "uqsp.qubit.core",
      initialStateConfig: { pluginId: "uqsp.qubit.core", stateKind: "statevector", params: { numQubits: 2 } },
      interactionChain: [
        { id: "step-1", type: "GATE", target: "q0", parameters: { name: "H" }, enabled: true, label: "Hadamard" },
        { id: "step-2", type: "GATE", target: "q0,q1", parameters: { name: "CNOT" }, enabled: true, label: "CNOT" }
      ],
      evolutionConfig: { mode: "discrete-steps", dt: 1, stepCount: 2, totalTime: 2, solverHints: {}, stopConditions: [], snapshotPolicy: { type: "every-step" } },
      measurementConfigs: [],
      projectionConfigs: [
        { id: "proj-1", projectionKind: "bloch", sourceTarget: "q0", renderHints: {}, refreshPolicy: "on-step", outputBinding: null },
        { id: "proj-2", projectionKind: "amplitude-bars", sourceTarget: "global", renderHints: {}, refreshPolicy: "on-step", outputBinding: null }
      ],
      backendHints: { preferred: "worker-ts", forbidden: [], fallbackAllowed: true },
      executionPolicy: { executionMode: "interactive-step", exactnessPreference: "exact", backendPreference: "worker-ts", reproducibilitySeed: null, diagnosticsLevel: "standard" },
      compareGroupId: null, branchMetadata: null, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    startSession(mockExperiment);

    clearProxies();
    
    addProxy({
      proxyId: 'qubit-1',
      sourceRef: null,
      proxyKind: 'qubit-sphere',
      projectionBinding: 'proj-1',
      transform: { position: [-1.5, 0, 0], rotation: [0,0,0,1], scale: [1,1,1] },
      visualStyle: { color: '#ffffff', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
      interactionBindings: []
    });

    addProxy({
      proxyId: 'qubit-2',
      sourceRef: null,
      proxyKind: 'qubit-sphere',
      projectionBinding: 'proj-1', 
      transform: { position: [1.5, 0, 0], rotation: [0,0,0,1], scale: [1,1,1] },
      visualStyle: { color: '#ffffff', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
      interactionBindings: []
    });

    addProxy({
      proxyId: 'bell-link',
      sourceRef: null,
      proxyKind: 'entanglement-link',
      projectionBinding: null,
      transform: { position: [0, 0, 0], rotation: [0,0,0,1], scale: [1,1,1] },
      visualStyle: { color: '#3b82f6', opacity: 0.8, wireframe: false, emissive: true, customMaterial: { startPos: [-1.5, 0, 0], endPos: [1.5, 0, 0], thickness: 2, arcHeight: 1.5 } },
      interactionBindings: []
    });
  };

  const handleStartWave = () => {
    const mockExperiment: Experiment = {
      id: crypto.randomUUID(),
      name: "Free Particle Expansion",
      domainFamily: "wavefunction-grid",
      pluginId: "uqsp.wave.grid",
      initialStateConfig: { pluginId: "uqsp.wave.grid", stateKind: "grid-wavefunction", params: { gridPoints: 512, xMin: -10, xMax: 10, x0: 0, k0: 5, sigma: 0.5 } },
      interactionChain: [
        { id: "step-1", type: "EVOLVE_DT", target: "global", parameters: { name: "EVOLVE_DT", dt: 0.05, potential: new Array(512).fill(0) }, enabled: true, label: "Evolve dt" }
      ],
      evolutionConfig: { mode: "discrete-steps", dt: 0.05, stepCount: 1, totalTime: 1, solverHints: {}, stopConditions: [], snapshotPolicy: { type: "none" } },
      measurementConfigs: [],
      projectionConfigs: [
        { id: "proj-3", projectionKind: "density-heatmap", sourceTarget: "global", renderHints: {}, refreshPolicy: "on-step", outputBinding: null }
      ],
      backendHints: { preferred: "worker-ts", forbidden: [], fallbackAllowed: true },
      executionPolicy: { executionMode: "interactive-step", exactnessPreference: "approximate", backendPreference: "worker-ts", reproducibilitySeed: null, diagnosticsLevel: "standard" },
      compareGroupId: null, branchMetadata: null, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };
    startSession(mockExperiment);

    clearProxies();

    addProxy({
      proxyId: 'wave-1',
      sourceRef: null,
      proxyKind: 'field-cloud',
      projectionBinding: 'proj-3',
      transform: { position: [0, -0.5, 0], rotation: [0,0,0,1], scale: [1,1,1] },
      visualStyle: { color: '#10b981', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
      interactionBindings: []
    });

    addProxy({
      proxyId: 'probe-1',
      sourceRef: null,
      proxyKind: 'measurement-probe',
      projectionBinding: null,
      transform: { position: [0, 1.5, 0], rotation: [0,0,0,1], scale: [0.5, 5, 2] },
      visualStyle: { color: '#ef4444', opacity: 0.1, wireframe: true, emissive: false, customMaterial: null },
      interactionBindings: []
    });
  };

  const handleStep = () => {
    if (activeSessionId) stepSession(activeSessionId, 1);
  };

  return (
    <div style={{ 
      display: 'flex', gap: '15px', padding: '12px 20px', 
      backgroundColor: '#1e1e1e', borderBottom: '1px solid #333',
      alignItems: 'center', zIndex: 50, position: 'relative'
    }}>
      <h1 style={{ margin: 0, fontSize: '18px', color: '#fff', marginRight: '20px', letterSpacing: '2px' }}>UQSP</h1>
      
      <button onClick={handleStart} style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s' }}>
        New Bell State Exp.
      </button>
      <button onClick={handleStartWave} style={{ padding: '8px 16px', background: '#eab308', color: '#111', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: 'background 0.2s' }}>
        New Wave Packet Exp.
      </button>
      <button onClick={handleStep} disabled={!activeSessionId} style={{ padding: '8px 16px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: activeSessionId ? 'pointer' : 'not-allowed', opacity: activeSessionId ? 1 : 0.5, fontWeight: 600, fontSize: '13px', transition: 'all 0.2s' }}>
        Step Over Interaction
      </button>
      
      <div style={{ width: '1px', height: '24px', background: '#444', margin: '0 10px' }} />
      
      <button onClick={undo} disabled={undoStack.length === 0} style={{ padding: '8px 16px', background: '#374151', color: 'white', border: 'none', borderRadius: '6px', cursor: undoStack.length > 0 ? 'pointer' : 'not-allowed', opacity: undoStack.length > 0 ? 1 : 0.5, fontSize: '13px' }}>
        Undo
      </button>
      <button onClick={redo} disabled={redoStack.length === 0} style={{ padding: '8px 16px', background: '#374151', color: 'white', border: 'none', borderRadius: '6px', cursor: redoStack.length > 0 ? 'pointer' : 'not-allowed', opacity: redoStack.length > 0 ? 1 : 0.5, fontSize: '13px' }}>
        Redo
      </button>
      
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', fontSize: '13px', color: '#aaa', fontFamily: 'monospace' }}>
        <span style={{ 
          display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', 
          background: workerStatus.includes('Ready') ? '#10b981' : '#f59e0b', marginRight: '8px' 
        }} />
        {workerStatus.includes('Ready') ? 'Worker Live' : 'Booting...'} | Session: {activeSessionId ? activeSessionId.substring(0, 8) : 'Offline'}
      </div>
    </div>
  );
};
