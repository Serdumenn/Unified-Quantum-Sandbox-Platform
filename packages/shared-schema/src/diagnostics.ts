import { EntityId, BackendId, ExactnessMode, ProjectionKind } from "./primitives";
import { ApproximationMetadata } from "./state";

export interface DiagnosticsReport {
  sessionId: EntityId;
  runtimeMs: number;
  memoryEstimateBytes: number;
  stepCount: number;
  backendId: BackendId;
  exactnessMode: ExactnessMode;
  approximationInfo: ApproximationMetadata | null;
  precisionWarnings: string[];
  projectionDiagnostics: ProjectionDiagnostics[];
  reproducibilityWarnings: string[];
}

export interface ProjectionDiagnostics {
  projectionKind: ProjectionKind;
  computeMs: number;
  cacheHit: boolean;
  fallbackUsed: boolean;
  fallbackReason: string | null;
}
