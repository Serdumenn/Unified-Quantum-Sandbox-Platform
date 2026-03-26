import { EntityId, DomainFamily, PluginId, StateKind, MeasurementKind, ProjectionKind, BackendId, ExactnessMode } from "./primitives";

export interface Experiment {
  id: EntityId;
  name: string;
  domainFamily: DomainFamily;
  pluginId: PluginId;
  initialStateConfig: InitialStateConfig;
  interactionChain: InteractionStep[];
  evolutionConfig: EvolutionConfig;
  measurementConfigs: MeasurementConfig[];
  projectionConfigs: ProjectionConfig[];
  backendHints: BackendHints;
  executionPolicy: ExecutionPolicy;
  compareGroupId: EntityId | null;
  branchMetadata: BranchMetadata | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface InitialStateConfig {
  pluginId: PluginId;
  stateKind: StateKind;
  params: Record<string, unknown>; // plugin-specific
}

export interface InteractionStep {
  id: EntityId;
  type: string;                     // plugin-specific interaction type
  target: EntityId | "global";
  parameters: Record<string, unknown>;
  enabled: boolean;
  label: string;
}

export interface EvolutionConfig {
  mode: "discrete-steps" | "continuous-time" | "hybrid";
  dt: number;
  stepCount: number;
  totalTime: number;
  solverHints: Record<string, unknown>;
  stopConditions: StopCondition[];
  snapshotPolicy: SnapshotPolicy;
}

export interface StopCondition {
  type: "max-steps" | "convergence" | "observable-threshold" | "manual";
  params: Record<string, unknown>;
}

export type SnapshotPolicy =
  | { type: "none" }
  | { type: "final-only" }
  | { type: "every-step" }
  | { type: "interval"; steps: number }
  | { type: "event-triggered"; eventTypes: string[] };

export interface MeasurementConfig {
  id: EntityId;
  measurementKind: MeasurementKind;
  target: EntityId | "global";
  basis: string | null;             // null for basis-agnostic measurements
  context: Record<string, unknown>;
  samplingConfig: SamplingConfig | null;
  timing: MeasurementTiming;
  outputLabel: string;
}

export interface SamplingConfig {
  shotCount: number;
  seed: number | null;
}

export interface MeasurementTiming {
  when: "before-evolution" | "after-evolution" | "at-step" | "continuous";
  atStep: number | null;
}

export interface ProjectionConfig {
  id: EntityId;
  projectionKind: ProjectionKind;
  sourceTarget: EntityId | "global";
  renderHints: Record<string, unknown>;
  refreshPolicy: "on-step" | "on-complete" | "manual";
  outputBinding: EntityId | null;   // scene node bağlantısı
}

export interface BackendHints {
  preferred: BackendId | null;
  forbidden: BackendId[];
  fallbackAllowed: boolean;
}

export interface ExecutionPolicy {
  executionMode: "realtime" | "batch" | "interactive-step";
  exactnessPreference: ExactnessMode;
  backendPreference: BackendId | null;
  reproducibilitySeed: number | null;
  diagnosticsLevel: "minimal" | "standard" | "verbose";
}

export interface BranchMetadata {
  parentExperimentId: EntityId;
  branchPoint: number;              // step index
  divergenceDescription: string;
}
