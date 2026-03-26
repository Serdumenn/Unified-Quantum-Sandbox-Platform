import { create } from 'zustand';
import type { EntityId, SimulationSession, Experiment, ProjectionConfig } from '@uqsp/shared-schema';
import { globalSimulationManager } from '@uqsp/simulation';

interface SimulationStore {
  sessions: Record<EntityId, SimulationSession>;
  activeSessionId: EntityId | null;
  workerStatus: string;
  projectionData: Record<EntityId, unknown>;

  startSession: (experiment: Experiment) => void;
  stepSession: (sessionId: EntityId, steps?: number) => void;
  pauseSession: (sessionId: EntityId) => void;
  resumeSession: (sessionId: EntityId) => void;
  cancelSession: (sessionId: EntityId) => void;
  requestProjection: (sessionId: EntityId, config: ProjectionConfig) => void;

  _setWorkerStatus: (status: string) => void;
  _updateSession: (session: SimulationSession) => void;
  _setProjectionData: (configId: EntityId, data: unknown) => void;
}

export const useSimulationStore = create<SimulationStore>()((set) => ({
  sessions: {},
  activeSessionId: null,
  workerStatus: "Booting Phase 2 Worker...",
  projectionData: {},

  startSession: (exp: Experiment) => {
    const session = globalSimulationManager.startSession(exp);
    set((state) => ({
      sessions: { ...state.sessions, [session.id]: session },
      activeSessionId: session.id
    }));
  },

  stepSession: (id: EntityId, steps = 1) => {
    globalSimulationManager.stepSession(id, steps);
  },

  pauseSession: (id: EntityId) => { console.log("Pause", id); },
  resumeSession: (id: EntityId) => { console.log("Resume", id); },
  cancelSession: (id: EntityId) => { console.log("Cancel", id); },
  requestProjection: (id: EntityId, config: ProjectionConfig) => { console.log("Projection Request", id, config); },

  _setWorkerStatus: (status) => set({ workerStatus: status }),
  _updateSession: (session) => set((state) => ({ sessions: { ...state.sessions, [session.id]: session } })),
  _setProjectionData: (configId, data) => set((state) => ({ projectionData: { ...state.projectionData, [configId]: data } }))
}));
