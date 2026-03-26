import { EntityId, PluginId, BackendId, ExactnessMode, MeasurementKind, StateKind, ProjectionKind } from "./primitives";
import { MeasurementConfig } from "./experiment";
import { DiagnosticsReport } from "./diagnostics";

export type SessionStatus =
  | "initializing"
  | "running"
  | "paused"
  | "completed"
  | "failed"
  | "canceled";

export interface SimulationSession {
  id: EntityId;
  experimentId: EntityId;
  pluginId: PluginId;
  backendId: BackendId;
  exactnessMode: ExactnessMode;
  status: SessionStatus;
  startedAt: string;
  finishedAt: string | null;
  currentStep: number;
  totalSteps: number;
  diagnostics: DiagnosticsReport;
  measurementRecords: MeasurementRecord[];
  snapshotRefs: SnapshotRef[];
  projectionArtifacts: ProjectionArtifact[];
  reproducibilityInfo: ReproducibilityInfo;
  errorInfo: SessionError | null;
}

export interface MeasurementRecord {
  recordId: EntityId;
  sessionId: EntityId;
  measurementConfigId: EntityId;
  measurementKind: MeasurementKind;
  target: EntityId | "global";
  basis: string | null;
  outcomeData: MeasurementOutcome;
  diagnostics: Record<string, unknown>;
  timestamp: string;
  stepIndex: number;
}

export type MeasurementOutcome =
  | { kind: "probability-distribution"; outcomes: Record<string, number> }
  | { kind: "sampled-outcomes"; shots: string[]; histogram: Record<string, number>; shotCount: number; seed: number | null }
  | { kind: "expectation-scalar"; value: number; uncertainty: number | null }
  | { kind: "vector-output"; values: number[]; labels: string[] }
  | { kind: "correlation-matrix"; matrix: number[][]; subsystemLabels: string[] }
  | { kind: "region-statistics"; region: string; probability: number; flux: number | null };

export interface SnapshotRef {
  snapshotId: EntityId;
  sessionId: EntityId;
  stepIndex: number;
  stateKind: StateKind;
  sizeBytes: number;
  storagePath: string | null;
}

export interface ProjectionArtifact {
  artifactId: EntityId;
  sessionId: EntityId;
  projectionConfigId: EntityId;
  projectionKind: ProjectionKind;
  stepIndex: number;
  renderData: unknown;
  cacheKey: string;
  version: string;
}

export interface ReproducibilityInfo {
  seed: number | null;
  deterministicDomain: boolean;
  pluginVersion: string;
  backendVersion: string;
  warnings: string[];
}

export interface SessionError {
  errorId: EntityId;
  type: ErrorType;
  severity: "warning" | "error" | "fatal";
  sourceLayer: string;
  message: string;
  machineCode: string;
  context: Record<string, unknown>;
  suggestedAction: string | null;
}

export type ErrorType =
  | "validation-error"
  | "runtime-execution-error"
  | "backend-connectivity-error"
  | "plugin-compatibility-error"
  | "projection-error"
  | "persistence-error"
  | "memory-limit-error"
  | "native-bridge-failure";
