import type { EntityId, Experiment, SimulationSession, WorkerMessage } from '@uqsp/shared-schema';

export class SimulationManager {
  private activeSessions = new Map<EntityId, SimulationSession>();
  private worker: Worker | null = null;
  
  constructor() {}

  attachWorker(w: Worker) {
    this.worker = w;
  }

  startSession(experiment: Experiment): SimulationSession {
    const session = {
      id: crypto.randomUUID(),
      experimentId: experiment.id,
      pluginId: experiment.pluginId,
      backendId: experiment.backendHints.preferred ?? "local-cpu",
      exactnessMode: experiment.executionPolicy.exactnessPreference,
      status: "initializing",
      startedAt: new Date().toISOString(),
      finishedAt: null,
      currentStep: 0,
      totalSteps: experiment.evolutionConfig.stepCount,
      diagnostics: { memoryUsageMB: 0, computeTimeMs: 0 },
      measurementRecords: [],
      snapshotRefs: [],
      projectionArtifacts: [],
      reproducibilityInfo: {
        seed: experiment.executionPolicy.reproducibilitySeed,
        deterministicDomain: true,
        pluginVersion: "1.0.0",
        backendVersion: "1.0.0",
        warnings: []
      },
      errorInfo: null
    } as unknown as SimulationSession;

    this.activeSessions.set(session.id, session);
    
    this.sendToWorker({
      messageId: crypto.randomUUID(),
      correlationId: null,
      type: "START_SESSION",
      timestamp: new Date().toISOString(),
      payload: { sessionId: session.id, experiment }
    } as WorkerMessage);

    return session;
  }

  stepSession(sessionId: EntityId, steps: number = 1) {
    this.sendToWorker({
      messageId: crypto.randomUUID(),
      correlationId: null,
      type: "STEP_SESSION",
      timestamp: new Date().toISOString(),
      payload: { sessionId, steps }
    } as WorkerMessage);
  }

  private sendToWorker(msg: WorkerMessage) {
    if (!this.worker) throw new Error("No worker attached to SimulationManager.");
    this.worker.postMessage(msg);
  }
}

export const globalSimulationManager = new SimulationManager();
