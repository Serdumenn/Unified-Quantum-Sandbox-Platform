import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { useSimulationStore } from '../../../stores/simulationStore';
import { useSceneStore } from '../../../stores/sceneStore';
import type { Experiment } from '@uqsp/shared-schema';

export const WavePacketDrawer: React.FC = () => {
  const [walls, setWalls] = useState<boolean[]>(new Array(32).fill(false));
  const [lastDeployed, setLastDeployed] = useState<string>("");

  const activeSessionId = useSimulationStore(state => state.activeSessionId);
  const startSession = useSimulationStore(state => state.startSession);
  const stepSession = useSimulationStore(state => state.stepSession);
  const clearProxies = useSceneStore(state => state.clearProxies);
  const addProxy = useSceneStore(state => state.addProxy);

  const toggleWall = (idx: number) => {
    const nw = [...walls];
    nw[idx] = !nw[idx];
    setWalls(nw);
  };

  const runWave = () => {
    const currentHash = JSON.stringify(walls);
    if (activeSessionId && currentHash === lastDeployed) {
      stepSession(activeSessionId, 1);
      return;
    }

    const potentialArray = new Array(512).fill(0);
    for (let i = 0; i < 512; i++) {
      const block = Math.floor(i / 16);
      if (walls[block]) {
        potentialArray[i] = 2000;
      }
    }

    const dynamicExperiment: Experiment = {
      id: crypto.randomUUID(),
      name: "Custom Potential Tunneling",
      domainFamily: "wavefunction-grid",
      pluginId: "uqsp.wave.grid",
      initialStateConfig: { pluginId: "uqsp.wave.grid", stateKind: "grid-wavefunction", params: { gridPoints: 512, xMin: -10, xMax: 10, x0: -6, k0: 12, sigma: 0.6 } },
      interactionChain: [
        { id: "step-1", type: "EVOLVE_DT", target: "global", parameters: { name: "EVOLVE_DT", dt: 0.04, potential: potentialArray }, enabled: true, label: "Evolve dt" }
      ],
      evolutionConfig: { mode: "discrete-steps", dt: 0.04, stepCount: 200, totalTime: 8, solverHints: {}, stopConditions: [], snapshotPolicy: { type: "every-step" } },
      measurementConfigs: [],
      projectionConfigs: [
        { id: "proj-wall", projectionKind: "density-heatmap", sourceTarget: "global", renderHints: {}, refreshPolicy: "on-step", outputBinding: null }
      ],
      backendHints: { preferred: "worker-ts", forbidden: [], fallbackAllowed: true },
      executionPolicy: { executionMode: "interactive-step", exactnessPreference: "approximate", backendPreference: "worker-ts", reproducibilitySeed: null, diagnosticsLevel: "standard" },
      compareGroupId: null, branchMetadata: null, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };

    setLastDeployed(currentHash);
    startSession(dynamicExperiment);
    clearProxies();

    addProxy({
      proxyId: 'wave-custom',
      sourceRef: null,
      proxyKind: 'field-cloud',
      projectionBinding: 'proj-wall',
      transform: { position: [0, -1, 0], rotation: [0, 0, 0, 1], scale: [1, 1, 1] },
      visualStyle: { color: '#10b981', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
      interactionBindings: []
    });
  };

  return (
    <Html position={[0, -2.5, 0]} center zIndexRange={[50, 0]}>
      <div style={{
        background: 'rgba(20, 20, 25, 0.9)', padding: '15px', borderRadius: '12px',
        backdropFilter: 'blur(10px)', border: '1px solid #10b981',
        boxShadow: '0 10px 30px rgba(0,0,0,0.6)', minWidth: '400px'
      }}>
        <h3 style={{ color: '#10b981', margin: '0 0 10px 0', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Wavemaker: Quantum Tunnels
        </h3>
        <div style={{ fontSize: '11px', color: '#888', marginBottom: '8px' }}>Draw potential barrier walls (V) to block/tunnel the incoming wave.</div>

        <div style={{ display: 'flex', gap: '2px', height: '40px', background: '#0a0a0a', border: '1px solid #333', borderRadius: '4px', overflow: 'hidden' }}>
          {walls.map((isWall, idx) => (
            <div
              key={idx}
              onPointerDown={() => toggleWall(idx)}
              onPointerEnter={(e) => { if (e.buttons === 1) toggleWall(idx); }}
              style={{
                flex: 1, height: '100%',
                background: isWall ? 'linear-gradient(180deg, #ef4444 0%, #7f1d1d 100%)' : 'transparent',
                borderRight: '1px solid #1a1a1a',
                cursor: 'crosshair',
                transition: 'background 0.1s'
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', alignItems: 'center' }}>
          <button onClick={() => setWalls(new Array(32).fill(false))} style={{ background: '#333', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}>CLEAR</button>

          <button onClick={runWave} style={{
            background: '#10b981', color: '#000', border: 'none', padding: '8px 20px',
            borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
          }}>
            {activeSessionId && JSON.stringify(walls) === lastDeployed ? "STEP TIMEFRAME ▶" : "DEPLOY & FIRE WAVE 💥"}
          </button>
        </div>
      </div>
    </Html>
  );
};
