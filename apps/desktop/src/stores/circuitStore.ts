import { create } from 'zustand';
import type { Experiment, ProjectionConfig } from '@uqsp/shared-schema';
import { useSimulationStore } from './simulationStore';
import { useSceneStore } from './sceneStore';

export interface QubitNode {
  id: string;
  position: [number, number, number];
}

export interface GateEvent {
  id: string;
  target: string;
  type: string;
}

interface CircuitStore {
  qubits: QubitNode[];
  gates: GateEvent[];
  selectedQubit: string | null;
  addQubit: () => void;
  addGate: (target: string, type: string) => void;
  selectQubit: (id: string | null) => void;
  clearCircuit: () => void;
  _compileAndRun: () => void;
}

export const useCircuitStore = create<CircuitStore>((set, get) => ({
  qubits: [],
  gates: [],
  selectedQubit: null,

  addQubit: () => {
    set(state => {
      const qId = `q${state.qubits.length}`;
      const position: [number, number, number] = [
        (state.qubits.length * 3) - 3,
        0,
        0
      ];
      return { qubits: [...state.qubits, { id: qId, position }] };
    });
    get()._compileAndRun();
  },

  addGate: (target, type) => {
    set(state => ({
      gates: [...state.gates, { id: crypto.randomUUID(), target, type }]
    }));
    get()._compileAndRun();
  },

  selectQubit: (id) => set({ selectedQubit: id }),

  clearCircuit: () => {
    set({ qubits: [], gates: [], selectedQubit: null });
    useSceneStore.getState().clearProxies();
  },

  _compileAndRun: () => {
    const { qubits, gates } = get();
    if (qubits.length === 0) return;

    const numQubits = qubits.length;

    const interactionChain = gates.map((g, i) => ({
      id: `step-${i + 1}`,
      type: "GATE",
      target: g.target,
      parameters: { name: g.type },
      enabled: true,
      label: g.type
    }));

    const projectionConfigs: ProjectionConfig[] = qubits.map(q => ({
      id: `proj-${q.id}`,
      projectionKind: "bloch",
      sourceTarget: q.id,
      renderHints: {},
      refreshPolicy: "on-step",
      outputBinding: null
    }));

    projectionConfigs.push({
      id: "proj-system-amplitudes",
      projectionKind: "amplitude-bars",
      sourceTarget: "system",
      renderHints: {},
      refreshPolicy: "on-step",
      outputBinding: null
    });

    const dynamicExperiment: Experiment = {
      id: crypto.randomUUID(),
      name: "Interactive Sandbox Simulation",
      domainFamily: "finite-hilbert",
      pluginId: "uqsp.qubit.core",
      initialStateConfig: { pluginId: "uqsp.qubit.core", stateKind: "statevector", params: { numQubits } },
      interactionChain,
      evolutionConfig: { mode: "discrete-steps", dt: 1, stepCount: Math.max(1, gates.length), totalTime: 1, solverHints: {}, stopConditions: [], snapshotPolicy: { type: "every-step" } },
      measurementConfigs: [],
      projectionConfigs,
      backendHints: { preferred: "worker-ts", forbidden: [], fallbackAllowed: true },
      executionPolicy: { executionMode: "interactive-step", exactnessPreference: "exact", backendPreference: "worker-ts", reproducibilitySeed: null, diagnosticsLevel: "standard" },
      compareGroupId: null, branchMetadata: null, tags: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
    };

    useSimulationStore.getState().startSession(dynamicExperiment);
    useSceneStore.getState().clearProxies();

    qubits.forEach(q => {
      useSceneStore.getState().addProxy({
        proxyId: `proxy-${q.id}`,
        sourceRef: null,
        proxyKind: 'qubit-sphere',
        projectionBinding: `proj-${q.id}`,
        transform: { position: q.position, rotation: [0, 0, 0, 1], scale: [1, 1, 1] },
        visualStyle: { color: '#ffffff', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
        interactionBindings: []
      });
    });

    useSceneStore.getState().addProxy({
      proxyId: 'proxy-system-amplitudes',
      sourceRef: null,
      proxyKind: 'amplitude-ui',
      projectionBinding: 'proj-system-amplitudes',
      transform: { position: [0, 0, 0], rotation: [0, 0, 0, 1], scale: [1, 1, 1] },
      visualStyle: { color: '#ffffff', opacity: 1, wireframe: false, emissive: false, customMaterial: null },
      interactionBindings: []
    });

    gates.forEach(g => {
      if (g.type === 'CNOT') {
        const pairs = g.target.split(',');
        if (pairs.length === 2) {
          const src = qubits.find(q => q.id === pairs[0]);
          const dst = qubits.find(q => q.id === pairs[1]);
          if (src && dst) {
            useSceneStore.getState().addProxy({
              proxyId: `link-${g.id}`,
              sourceRef: null,
              proxyKind: 'entanglement-link',
              projectionBinding: null,
              transform: { position: [0, 0, 0], rotation: [0, 0, 0, 1], scale: [1, 1, 1] },
              visualStyle: {
                color: '#3b82f6', opacity: 0.9, wireframe: false, emissive: true,
                customMaterial: { startPos: src.position, endPos: dst.position, arcHeight: 1.5, thickness: 4 }
              },
              interactionBindings: []
            });
          }
        }
      }
    });
  }
}));
