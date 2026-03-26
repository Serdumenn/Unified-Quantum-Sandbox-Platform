import { EntityId, StateKind, DomainFamily, PluginId, ExactnessMode } from "./primitives";

export interface PhysicsStateEnvelope {
  stateId: EntityId;
  stateKind: StateKind;
  domainFamily: DomainFamily;
  pluginId: PluginId;
  exactnessMode: ExactnessMode;
  version: string;
  stepIndex: number;
  payload: unknown;               // plugin-specific internal state
  hash: string;                   // SHA-256 of canonical serialization
  metadata: StateMetadata;
}

export interface StateMetadata {
  systemSize: number;             // qubit sayısı, grid boyutu, vs.
  subsystems: SubsystemInfo[];
  approximationInfo: ApproximationMetadata | null;
}

export interface SubsystemInfo {
  id: EntityId;
  label: string;
  dimension: number;
}

export interface ApproximationMetadata {
  family: string;                   // örn: "mean-field", "tensor-network-mps"
  assumptions: string[];
  subsystemLimits: Record<string, number>;
  warningLevel: "none" | "low" | "medium" | "high";
  confidenceNote: string | null;
  reducedStateUsed: boolean;
}
