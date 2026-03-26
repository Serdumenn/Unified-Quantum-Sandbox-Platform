import { EntityId, BackendId } from "./primitives";
import { Experiment, MeasurementConfig } from "./experiment";
import { ProjectionRequest, ProjectionResult } from "./projection";
import { SimulationSession, MeasurementRecord, SessionError } from "./simulation";

export interface WorkerMessage<T = unknown> {
  messageId: EntityId;
  correlationId: EntityId | null;   // response için ilgili request id
  type: WorkerMessageType;
  timestamp: string;                // ISO 8601
  payload: T;
}

// App → Worker
export type AppToWorkerMessageType =
  | "INIT_WORKER"
  | "REGISTER_PLUGINS"
  | "START_SESSION"
  | "STEP_SESSION"
  | "PAUSE_SESSION"
  | "RESUME_SESSION"
  | "CANCEL_SESSION"
  | "REQUEST_PROJECTION"
  | "REQUEST_MEASUREMENT"
  | "REQUEST_SNAPSHOT"
  | "DISPOSE_SESSION";

// Worker → App
export type WorkerToAppMessageType =
  | "WORKER_READY"
  | "SESSION_STARTED"
  | "SESSION_PROGRESS"
  | "SESSION_COMPLETED"
  | "SESSION_FAILED"
  | "SESSION_PAUSED"
  | "PROJECTION_READY"
  | "MEASUREMENT_READY"
  | "SNAPSHOT_READY"
  | "DIAGNOSTICS_UPDATE"
  | "PLUGIN_NOT_FOUND"
  | "BACKEND_UNAVAILABLE"
  | "INVALID_CONFIG"
  | "PROJECTION_UNSUPPORTED"
  | "MEMORY_LIMIT_RISK"
  | "SESSION_CANCELED"
  | "NATIVE_BRIDGE_FAILURE";

export type WorkerMessageType = AppToWorkerMessageType | WorkerToAppMessageType;

export interface StartSessionPayload {
  sessionId: EntityId;
  experiment: Experiment;
  backendId: BackendId;
}

export interface StepSessionPayload {
  sessionId: EntityId;
  steps: number;
}

export interface RequestProjectionPayload {
  sessionId: EntityId;
  request: ProjectionRequest;
}

export interface RequestMeasurementPayload {
  sessionId: EntityId;
  config: MeasurementConfig;
}

export interface RequestSnapshotPayload {
  sessionId: EntityId;
  stepIndex: number;
}

export interface SessionProgressPayload {
  sessionId: EntityId;
  currentStep: number;
  totalSteps: number;
  elapsedMs: number;
  estimatedRemainingMs: number | null;
}

export interface SessionCompletedPayload {
  sessionId: EntityId;
  summary: SimulationSession;
}

export interface SessionFailedPayload {
  sessionId: EntityId;
  error: SessionError;
}

export interface ProjectionReadyPayload {
  sessionId: EntityId;
  result: ProjectionResult;
}

export interface MeasurementReadyPayload {
  sessionId: EntityId;
  record: MeasurementRecord;
}

export interface MemoryLimitRiskPayload {
  sessionId: EntityId;
  estimatedBytes: number;
  limitBytes: number;
  recommendation: string;
}
