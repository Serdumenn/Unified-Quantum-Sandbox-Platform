import { EntityId, ProjectionKind, PluginId, ExactnessMode } from "./primitives";
import { PhysicsStateRef } from "./workspace";
import { ProjectionDiagnostics } from "./diagnostics";

export interface ProjectionRequest {
  requestId: EntityId;
  sessionId: EntityId;
  pluginId: PluginId;
  stateRef: PhysicsStateRef;
  projectionKind: ProjectionKind;
  projectionParams: Record<string, unknown>;
  targetViewId: EntityId | null;
}

export interface ProjectionResult {
  projectionId: EntityId;
  requestId: EntityId;
  projectionKind: ProjectionKind;
  sourceStateRef: PhysicsStateRef;
  renderData: ProjectionRenderData;
  diagnostics: ProjectionDiagnostics;
  cacheKey: string;
  version: string;
  exactnessMode: ExactnessMode;
}

export type ProjectionRenderData =
  | BlochRenderData
  | AmplitudeBarRenderData
  | PhaseMapRenderData
  | MatrixHeatmapRenderData
  | CorrelationGraphRenderData
  | DensityHeatmapRenderData
  | VolumeDensityRenderData
  | TimelineTraceRenderData
  | CompareOverlayRenderData;

export interface BlochRenderData {
  kind: "bloch";
  qubitStates: Array<{
    qubitId: EntityId;
    x: number; y: number; z: number;
    label: string;
  }>;
}

export interface AmplitudeBarRenderData {
  kind: "amplitude-bars";
  basis: string[];
  amplitudes: Array<{
    basisLabel: string;
    real: number;
    imaginary: number;
    probability: number;
    phase: number;
  }>;
}

export interface PhaseMapRenderData {
  kind: "phase-map";
  width: number;
  height: number;
  phaseData: Float32Array;
  amplitudeData: Float32Array;
  xRange: [number, number];
  yRange: [number, number];
}

export interface MatrixHeatmapRenderData {
  kind: "matrix-heatmap";
  rows: number;
  cols: number;
  rowLabels: string[];
  colLabels: string[];
  values: number[][];
  phases: number[][];
}

export interface CorrelationGraphRenderData {
  kind: "correlation-graph";
  nodes: Array<{ id: EntityId; label: string; position: [number, number] }>;
  edges: Array<{ source: EntityId; target: EntityId; correlationValue: number; type: string }>;
}

export interface DensityHeatmapRenderData {
  kind: "density-heatmap";
  width: number;
  height: number;
  data: Float32Array;
  xRange: [number, number];
  yRange: [number, number];
}

export interface VolumeDensityRenderData {
  kind: "volume-density";
  gridSize: [number, number, number];
  densityBuffer: Float32Array;
  phaseBuffer: Float32Array | null;
  worldBounds: { min: [number, number, number]; max: [number, number, number] };
}

export interface TimelineTraceRenderData {
  kind: "timeline-trace";
  steps: Array<{ stepIndex: number; time: number; values: Record<string, number> }>;
  observableLabels: string[];
}

export interface CompareOverlayRenderData {
  kind: "compare-overlay";
  sessions: Array<{ sessionId: EntityId; label: string; data: ProjectionRenderData }>;
}
