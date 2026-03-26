export type EntityId = string; // UUID v4
export type PluginId = string; // örn: "qubit-core@1.0.0"
export type DomainFamily =
  | "finite-hilbert"
  | "wavefunction-grid"
  | "open-quantum"
  | "approximate-many-body"
  | "field-lattice";

export type ExactnessMode =
  | "exact"
  | "approximate"
  | "hybrid"
  | "visualization-only";

export type StateKind =
  | "statevector"
  | "density-matrix"
  | "grid-wavefunction"
  | "approximate-composite"
  | "lattice-field";

export type BackendId =
  | "ts-dense"
  | "ts-sparse"
  | "worker-ts"
  | "native-rust"
  | "wasm"
  | "python-bridge";

export type ProjectionKind =
  | "bloch"
  | "amplitude-bars"
  | "phase-map"
  | "matrix-heatmap"
  | "correlation-graph"
  | "density-heatmap"
  | "volume-density"
  | "timeline-trace"
  | "compare-overlay";

export type MeasurementKind =
  | "basis-projective"
  | "expectation-value"
  | "multi-shot-sampling"
  | "subsystem-partial-trace"
  | "field-region-probe"
  | "correlation-two-point";
