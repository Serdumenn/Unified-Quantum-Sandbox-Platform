# UQSP — Unified Quantum Sandbox Platform
## Master Reference Document v1.0
### Canonical technical and design authority for all AI-assisted implementation

---

## 0. Bu Belgenin Statüsü

Bu belge projenin **tek gerçek kaynağıdır (single source of truth).**

AI code araçları bu belgeyi okuyarak:
- Neyi inşa ettiğini anlar
- Hangi sınırın nerede çizili olduğunu bilir
- Hangi kararların verildiğini ve neden verildiğini öğrenir
- Belirsizliği kendisi doldurmaz — durur ve sorar

**Bu belge şunları kapsar:**
- Ürün vizyonu ve felsefi kararlar
- Tam sistem mimarisi ve modül sınırları
- TypeScript ile yazılmış tüm çekirdek type/interface tanımları
- Plugin sistemi ve lifecycle
- Store mimarisi
- Worker iletişim protokolü
- Projection ve render pipeline
- Dosya/klasör yapısı
- Implementation sırası (ne önce kurulur, ne sonra)
- İhlal edilemez kurallar

**Bu belgede olmayan şeyler:**
- Haftalık görev listesi
- Kullanıcı hikayeleri
- Pazarlama dili

---

## 1. Vizyon

### 1.1 Tek cümle tanım

> Kuantum sistemlerin iç davranışını — süperpozisyon, evrim, ölçüm, girişim, dolanıklık — soyut ama manipüle edilebilir bir uzayda keşfetmek, deney kurmak ve matematiksel olarak deneyimlemek için tasarlanmış, çoklu fizik domain desteğine sahip modüler bir masaüstü araştırma platformu.

### 1.2 Platform ne değildir

- Oyun motoru değildir
- Fotogerçekçi fizik simülatörü değildir
- Kuantum bilgisayar emülatörü değildir
- Her şeyi exact çözdüğünü iddia eden bir sistem değildir
- Sadece eğitim amaçlı basitleştirilmiş bir demo değildir

### 1.3 Kullanıcı kim?

Solo araştırmacı/meraklı. Kuantum mekaniğini ve parçacık davranışlarını matematiksel olarak anlamak, görselleştirmek ve kendi deneyleri tasarlayarak keşfetmek isteyen biri.

### 1.4 Temel keşif döngüsü

Platformun tüm mimarisinin hizmet ettiği döngü:

```
STATE → EVOLUTION → INTERACTION → MEASUREMENT → REPRESENTATION
  ↑                                                      |
  └──────────────── yeni deney / branch ─────────────────┘
```

Bu döngünün her adımı:
- Farklı bir modül tarafından işlenir
- Farklı bir veri tipi üretir
- Farklı bir katmana aittir

---

## 2. İhlal Edilemez Kurallar

Bu kurallar mimari kararların temelidir. Hiçbir implementation gerekçesiyle çiğnenemez.

| # | Kural |
|---|-------|
| 1 | `scene` ile `state` eş anlamlı değildir. Scene kullanıcı nesnesidir. State solver iç nesnesidir. |
| 2 | `render` ile `projection` aynı katman değildir. Projection matematiksel dönüşümdür. Render görsel çıktıdır. |
| 3 | `plugin` ile `backend` karıştırılmaz. Plugin fizik domaindir. Backend hesaplama motorudur. |
| 4 | `measurement output` ile `visualization artifact` ayrıdır. |
| 5 | `exactness` bilgisi her session ve projection'da korunur ve UI'da gizlenmez. |
| 6 | 3D uzay fiziksel state manifoldunun literal karşılığı değildir. Temsil katmanıdır. |
| 7 | Worker state ile UI state aynı veri yapısında yaşamaz. |
| 8 | Workspace persistence ile runtime snapshot storage ayrıdır. |
| 9 | Render katmanı ham domain state'i doğrudan tüketmez. Her render projection üzerinden beslenir. |
| 10 | UI thread'de hiçbir zaman ağır simülasyon çalışmaz. |

---

## 3. Teknoloji Stack'i

Tüm kararlar verilmiştir. Tartışmaya kapalıdır.

```
Desktop Shell     : Tauri (Rust tabanlı native desktop wrapper)
UI Framework      : React 18+ / TypeScript strict mode
Build Tool        : Vite
3D Layer          : React Three Fiber + Three.js
App State         : Zustand (slice mimarisiyle)
Schema Validation : Zod
Monorepo          : pnpm workspaces
Compute Isolation : Web Workers (ilk faz)
Native Compute    : Tauri Commands + Rust (ikinci faz)
Research Bridge   : Python / Pyodide (üçüncü faz, opsiyonel)
```

---

## 4. Monorepo Yapısı

```
uqsp/
├── apps/
│   └── desktop/                    # Tauri uygulaması
│       ├── src-tauri/              # Rust Tauri backend
│       └── src/                    # React entry point
│
├── packages/
│   ├── core/                       # Global contracts, plugin registry, orchestration
│   ├── shared-schema/              # Tüm paylaşılan Zod şemaları ve TypeScript tipleri
│   ├── math/                       # Complex numbers, matrix ops, linear algebra utils
│   ├── plugin-sdk/                 # Plugin geliştirmek için base classes ve utilities
│   │
│   ├── scene/                      # Scene graph, node tree, viewport management
│   ├── experiment/                 # Experiment definition, operation chain, branch logic
│   ├── projection/                 # Projection request/response pipeline
│   ├── simulation/                 # Session lifecycle, worker orchestration
│   ├── persistence/                # Workspace save/load, schema versioning, migration
│   ├── diagnostics/                # Logging, metrics, dev tools
│   │
│   ├── render-2d/                  # 2D chart ve panel render adapterleri
│   ├── render-3d/                  # Three.js/R3F tabanlı 3D render adapterleri
│   ├── ui/                         # Panel sistemi, layout, komponent kütüphanesi
│   │
│   ├── worker-runtime/             # Web Worker içinde çalışan simulation executor
│   ├── native-bridge/              # Tauri command bridge (faz 2)
│   │
│   ├── plugins/
│   │   ├── qubit-core/             # Finite Hilbert, statevector, gates
│   │   ├── wave-grid/              # Grid-based wavefunction, Schrödinger
│   │   ├── open-quantum/           # Density matrix, Lindblad, decoherence
│   │   ├── manybody-approx/        # Approximate many-body, tensor sketches
│   │   └── field-lattice/          # Lattice field configs (faz 4+)
│   │
│   └── testing/                    # Shared test utilities, golden snapshots
│
└── docs/                           # Bu belge ve diğer referans dökümanlar
```

### 4.1 Modül bağımlılık kuralları

```
shared-schema    → hiçbir iç pakete bağımlı değil
math             → shared-schema
core             → shared-schema, math
plugin-sdk       → core, shared-schema, math
plugins/*        → plugin-sdk (core'a doğrudan bağlanamaz)
scene            → core, shared-schema
experiment       → core, shared-schema
projection       → core, shared-schema
simulation       → core, experiment, shared-schema
persistence      → core, shared-schema
render-2d        → projection, shared-schema
render-3d        → projection, scene, shared-schema
ui               → scene, experiment, simulation, render-2d, render-3d
worker-runtime   → plugins/*, plugin-sdk, math
apps/desktop     → ui, persistence, core
```

**Yasak bağımlılıklar:**
- `plugins/*` → `ui` (plugin UI'yı bilemez)
- `render-*` → `plugins/*` (render plugin'i bilemez)
- `scene` → `simulation` (scene simülasyonu bilemez)
- `worker-runtime` → `ui` (worker UI'yı bilemez)

---

## 5. Çekirdek Type Sistemi

Bu tipler `packages/shared-schema` içinde yaşar ve tüm sistem bunlara bağlıdır.

### 5.1 Temel scalar tipler

```typescript
// packages/shared-schema/src/primitives.ts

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
```

### 5.2 Workspace ve Scene tipleri

```typescript
// packages/shared-schema/src/workspace.ts

export interface Workspace {
  id: EntityId;
  name: string;
  schemaVersion: string;        // "1.0.0"
  appVersion: string;
  createdAt: string;            // ISO 8601
  updatedAt: string;
  scenes: EntityId[];
  experiments: EntityId[];
  templates: EntityId[];
  pluginRequirements: PluginRequirement[];
  projectionPresets: ProjectionPreset[];
  savedRunIds: EntityId[];
  annotations: Annotation[];
  userSettings: UserSettings;
}

export interface PluginRequirement {
  pluginId: PluginId;
  minimumVersion: string;
  optional: boolean;
}

export interface Scene {
  id: EntityId;
  name: string;
  nodeIds: EntityId[];
  cameraStates: CameraState[];
  viewportLayout: ViewportLayout;
  annotationIds: EntityId[];
  linkedExperimentIds: EntityId[];
  renderConfig: SceneRenderConfig;
}

export interface SceneNode {
  id: EntityId;
  type: SceneNodeType;
  name: string;
  transform: Transform3D;
  visible: boolean;
  locked: boolean;
  parentId: EntityId | null;
  childIds: EntityId[];
  linkedPhysicsRef: PhysicsStateRef | null;
  linkedProjectionPresetId: EntityId | null;
  metadata: Record<string, unknown>;
}

export type SceneNodeType =
  | "QuantumObjectNode"
  | "FieldVolumeNode"
  | "MeasurementProbeNode"
  | "OperatorNode"
  | "LinkNode"
  | "GroupNode"
  | "AnnotationNode"
  | "TimelineNode"
  | "CameraNode";

export interface PhysicsStateRef {
  stateId: EntityId;
  domainId: DomainFamily;
  pluginId: PluginId;
  sessionId: EntityId;
  snapshotIndex: number | null;
}

export interface Transform3D {
  position: [number, number, number];
  rotation: [number, number, number, number]; // quaternion
  scale: [number, number, number];
}

export interface CameraState {
  id: EntityId;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  near: number;
  far: number;
}

export interface ViewportLayout {
  mode: "single" | "split-2h" | "split-2v" | "split-4";
  panels: ViewportPanel[];
}

export interface ViewportPanel {
  id: EntityId;
  cameraStateId: EntityId;
  renderMode: "3d" | "2d" | "inspector";
}
```

### 5.3 Experiment tipleri

```typescript
// packages/shared-schema/src/experiment.ts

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
```

### 5.4 Simulation Session tipleri

```typescript
// packages/shared-schema/src/simulation.ts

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
  storagePath: string | null;   // null = in-memory, string = file path
}

export interface ProjectionArtifact {
  artifactId: EntityId;
  sessionId: EntityId;
  projectionConfigId: EntityId;
  projectionKind: ProjectionKind;
  stepIndex: number;
  renderData: unknown;              // projection-kind-specific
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
```

### 5.5 Diagnostics tipleri

```typescript
// packages/shared-schema/src/diagnostics.ts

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

export interface ApproximationMetadata {
  family: string;                   // örn: "mean-field", "tensor-network-mps"
  assumptions: string[];
  subsystemLimits: Record<string, number>;
  warningLevel: "none" | "low" | "medium" | "high";
  confidenceNote: string | null;
  reducedStateUsed: boolean;
}

export interface ProjectionDiagnostics {
  projectionKind: ProjectionKind;
  computeMs: number;
  cacheHit: boolean;
  fallbackUsed: boolean;
  fallbackReason: string | null;
}
```

---

## 6. Plugin Sistemi

### 6.1 Plugin Manifest

```typescript
// packages/plugin-sdk/src/manifest.ts

export interface PluginManifest {
  id: PluginId;
  version: string;                  // semver
  domainFamily: DomainFamily;
  displayName: string;
  description: string;
  author: string;
  supportedStateKinds: StateKind[];
  supportedMeasurementKinds: MeasurementKind[];
  supportedProjectionKinds: ProjectionKind[];
  supportedBackends: BackendId[];
  exactnessSupport: {
    canRunExact: boolean;
    canRunApproximate: boolean;
    approximationFamilies: string[];
  };
  serializationVersion: string;
  migrationSupport: {
    fromVersions: string[];
    migrationScript: string | null;
  } | null;
  capabilities: PluginCapabilities;
}

export interface PluginCapabilities {
  domainFamily: DomainFamily;
  supportsStateKinds: StateKind[];
  supportsMeasurements: MeasurementKind[];
  supportsProjections: ProjectionKind[];
  supportsApproximation: boolean;
  supportsDecoherence: boolean;
  supports3DProxy: boolean;
  supportsReducedState: boolean;
  supportsMultiShot: boolean;
  supportsTimeBranching: boolean;
  maxSystemSize: number | null;     // null = unbounded (approximate)
}
```

### 6.2 Plugin Contract (zorunlu interface)

Her physics plugin bu interface'i tam olarak implement etmek zorundadır:

```typescript
// packages/plugin-sdk/src/contract.ts

export interface PhysicsPlugin {
  readonly manifest: PluginManifest;

  // Capability discovery
  describeCapabilities(): PluginCapabilities;

  // State lifecycle
  createState(config: InitialStateConfig): PhysicsStateEnvelope;
  validateStateConfig(config: InitialStateConfig): ValidationResult;
  serializeState(state: PhysicsStateEnvelope): SerializedState;
  deserializeState(blob: SerializedState): PhysicsStateEnvelope;

  // Evolution
  evolve(
    state: PhysicsStateEnvelope,
    config: EvolutionConfig,
    options: EvolutionRuntimeOptions
  ): EvolutionResult;

  // Interaction
  applyInteraction(
    state: PhysicsStateEnvelope,
    step: InteractionStep
  ): PhysicsStateEnvelope;

  // Measurement
  measure(
    state: PhysicsStateEnvelope,
    config: MeasurementConfig
  ): MeasurementOutcome;

  // Projection (state → render-ready data)
  project(
    state: PhysicsStateEnvelope,
    config: ProjectionConfig
  ): ProjectionResult;

  // Cost estimation
  estimateExecutionCost(config: Experiment): ExecutionCostEstimate;
}

// Plugin tarafından implement edilmesi önerilen ama zorunlu olmayan metodlar:
export interface PhysicsPluginOptional extends PhysicsPlugin {
  reduceState(state: PhysicsStateEnvelope, subsystem: EntityId[]): PhysicsStateEnvelope;
  computeDiagnostics(state: PhysicsStateEnvelope): Record<string, unknown>;
  suggestProjectionDefaults(stateKind: StateKind): ProjectionConfig[];
  suggestApproximationPolicy(config: Experiment): ApproximationMetadata;
  generatePresets(): Experiment[];
  sceneProxyMappingHints(state: PhysicsStateEnvelope): SceneProxyHint[];
  computeStateHash(state: PhysicsStateEnvelope): string;
}
```

### 6.3 State Envelope

```typescript
// packages/shared-schema/src/state.ts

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

export interface SerializedState {
  pluginId: PluginId;
  serializationVersion: string;
  stateKind: StateKind;
  exactnessMode: ExactnessMode;
  blob: string;                   // JSON veya base64
  hash: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Array<{ field: string; message: string }>;
}

export interface EvolutionRuntimeOptions {
  backendId: BackendId;
  cancellationToken: { canceled: boolean };
  progressCallback: (step: number, total: number) => void;
}

export interface EvolutionResult {
  finalState: PhysicsStateEnvelope;
  intermediateSnapshots: PhysicsStateEnvelope[];
  diagnostics: Record<string, unknown>;
  completed: boolean;
}

export interface ExecutionCostEstimate {
  estimatedMs: number;
  estimatedMemoryBytes: number;
  confidence: "low" | "medium" | "high";
  warnings: string[];
}
```

### 6.4 Projection tipleri

```typescript
// packages/shared-schema/src/projection.ts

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

// Her projection kind için typed render data:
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
    x: number; y: number; z: number;  // Bloch vector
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
    phase: number;               // radians
  }>;
}

export interface MatrixHeatmapRenderData {
  kind: "matrix-heatmap";
  rows: number;
  cols: number;
  rowLabels: string[];
  colLabels: string[];
  values: number[][];           // magnitude
  phases: number[][];           // radians
}

export interface VolumeDensityRenderData {
  kind: "volume-density";
  gridSize: [number, number, number];
  densityBuffer: Float32Array;  // probability density per voxel
  phaseBuffer: Float32Array | null;
  worldBounds: {
    min: [number, number, number];
    max: [number, number, number];
  };
}

export interface CorrelationGraphRenderData {
  kind: "correlation-graph";
  nodes: Array<{ id: EntityId; label: string; position: [number, number] }>;
  edges: Array<{
    source: EntityId;
    target: EntityId;
    correlationValue: number;  // -1 to 1
    type: string;
  }>;
}

export interface DensityHeatmapRenderData {
  kind: "density-heatmap";
  width: number;
  height: number;
  data: Float32Array;
  xRange: [number, number];
  yRange: [number, number];
}

export interface PhaseMapRenderData {
  kind: "phase-map";
  width: number;
  height: number;
  phaseData: Float32Array;       // -π to π
  amplitudeData: Float32Array;
  xRange: [number, number];
  yRange: [number, number];
}

export interface TimelineTraceRenderData {
  kind: "timeline-trace";
  steps: Array<{
    stepIndex: number;
    time: number;
    values: Record<string, number>;  // observable label → value
  }>;
  observableLabels: string[];
}

export interface CompareOverlayRenderData {
  kind: "compare-overlay";
  sessions: Array<{
    sessionId: EntityId;
    label: string;
    data: ProjectionRenderData;
  }>;
}
```

### 6.5 Plugin Lifecycle

```
1. DISCOVERY      Uygulama başlarken registry tüm bundled plugin'leri tarar
2. MANIFEST_PARSE Plugin manifest okunur ve validate edilir
3. SCHEMA_VALID   Manifest Zod şemasından geçirilir
4. CAPABILITY_REG Plugin capabilities registry'e kaydedilir
5. WARMUP         (opsiyonel) Plugin ilk hazırlık işlemlerini yapar
6. READY          Plugin deney almaya hazır
7. EXEC_REQUESTS  Experiment sessionları boyunca çalışır
8. TEARDOWN       Uygulama kapanırken cleanup
```

---

## 7. Worker Message Protokolü

Worker ile App Runtime arasındaki tüm iletişim bu protokol üzerinden gider.

### 7.1 Message Envelope

```typescript
// packages/shared-schema/src/worker-protocol.ts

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
```

### 7.2 Payload tipleri (App → Worker)

```typescript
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
```

### 7.3 Payload tipleri (Worker → App)

```typescript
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
```

---

## 8. Store Mimarisi (Zustand)

Her store kendi slice'ında yaşar. Store'lar arası bağ sadece EntityId ile kurulur.

### 8.1 Store listesi ve sorumlulukları

```typescript
// packages/ui/src/stores/

workspaceStore    // aktif workspace, save/load durumu
sceneStore        // scene node tree, camera, viewport
experimentStore   // experiment tanımları, seçili experiment, edit durumu
simulationStore   // aktif sessionlar, job durumları, projection artifacts
selectionStore    // seçili/hover entity id'leri
uiStore           // panel layout, modal state, araç modu
historyStore      // command log, undo/redo stack
settingsStore     // kullanıcı tercihleri, render ayarları
```

### 8.2 Store interface örnekleri

```typescript
// workspaceStore
interface WorkspaceStore {
  activeWorkspaceId: EntityId | null;
  workspaces: Record<EntityId, Workspace>;
  saveStatus: "idle" | "saving" | "saved" | "error";
  loadStatus: "idle" | "loading" | "loaded" | "error";

  loadWorkspace: (path: string) => Promise<void>;
  saveWorkspace: () => Promise<void>;
  createWorkspace: (name: string) => void;
  closeWorkspace: () => void;
}

// simulationStore
interface SimulationStore {
  sessions: Record<EntityId, SimulationSession>;
  activeSessionId: EntityId | null;
  workerStatus: "uninitialized" | "ready" | "busy" | "error";

  startSession: (experiment: Experiment) => Promise<EntityId>;
  pauseSession: (sessionId: EntityId) => void;
  resumeSession: (sessionId: EntityId) => void;
  cancelSession: (sessionId: EntityId) => void;
  requestProjection: (sessionId: EntityId, config: ProjectionConfig) => void;
}

// historyStore
interface HistoryStore {
  commandLog: Command[];
  undoStack: Command[];
  redoStack: Command[];
  maxHistorySize: number;

  execute: (command: Command) => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
}
```

---

## 9. Command Sistemi

Tüm kullanıcı mutasyonları Command pattern üzerinden geçer.

```typescript
// packages/core/src/commands.ts

export interface Command<TPayload = unknown> {
  commandId: EntityId;
  type: string;
  payload: TPayload;
  timestamp: string;
  execute: () => void;
  undo: () => void;
  redo: () => void;
  canMergeWith?: (other: Command) => boolean;
  serialize?: () => Record<string, unknown>;
}

// Command aileleri:
// scene.*       → SceneMutationCommand
// experiment.*  → ExperimentEditCommand
// projection.*  → ProjectionPresetCommand
// annotation.*  → AnnotationCommand
// workspace.*   → WorkspaceCommand
```

---

## 10. Render Adapter Sistemi

Render adapter, projection data'yı React/Three.js'e uygun biçime dönüştürür.

```typescript
// packages/render-2d/src/adapter.ts
// packages/render-3d/src/adapter.ts

export interface RenderAdapter<T extends ProjectionRenderData = ProjectionRenderData> {
  readonly supportedKinds: ProjectionKind[];

  canRender(projectionKind: ProjectionKind): boolean;
  buildRenderModel(projection: ProjectionResult): RenderModel<T>;
  update(model: RenderModel<T>, newProjection: ProjectionResult): RenderModel<T>;
  dispose(model: RenderModel<T>): void;
}

export interface RenderModel<T extends ProjectionRenderData = ProjectionRenderData> {
  id: EntityId;
  projectionKind: ProjectionKind;
  data: T;
  version: string;
  lastUpdatedAt: string;
}
```

**Önemli:** RenderAdapter ile React component aynı şey değildir.
- Adapter → `RenderModel` üretir
- React component → `RenderModel` tüketir ve görsel çizer

---

## 11. 3D Scene Proxy Sistemi

```typescript
// packages/scene/src/proxy.ts

export interface SceneProxy {
  proxyId: EntityId;
  sourceRef: PhysicsStateRef | null;
  proxyKind: SceneProxyKind;
  transform: Transform3D;
  visualStyle: ProxyVisualStyle;
  interactionBindings: ProxyInteractionBinding[];
  projectionBinding: EntityId | null;   // ProjectionConfig id
}

export type SceneProxyKind =
  | "qubit-sphere"      // Bloch sphere representation
  | "field-cloud"       // volumetric probability cloud
  | "operator-gizmo"   // operator visualization
  | "measurement-probe" // measurement position marker
  | "entanglement-link" // correlations between subsystems
  | "trajectory-trace"; // time evolution path

export interface ProxyVisualStyle {
  color: string;
  opacity: number;
  wireframe: boolean;
  emissive: boolean;
  customMaterial: Record<string, unknown> | null;
}

export interface ProxyInteractionBinding {
  eventType: "click" | "drag" | "hover";
  action: string;
  params: Record<string, unknown>;
}

export interface SceneProxyHint {
  recommendedProxyKind: SceneProxyKind;
  suggestedProjectionKind: ProjectionKind;
  defaultStyle: ProxyVisualStyle;
}
```

**Binding policy:** Scene proxy, projection result üzerinden güncellenir. Hiçbir zaman doğrudan physics state pointer tutmaz.

---

## 12. Persistence ve Serialization

```typescript
// packages/persistence/src/format.ts

export interface WorkspaceFile {
  fileFormat: "uqsp-workspace";
  schemaVersion: string;          // "1.0.0"
  appVersion: string;
  pluginVersions: Record<PluginId, string>;
  savedAt: string;
  migrationMetadata: MigrationMetadata | null;

  workspace: Workspace;
  scenes: Record<EntityId, Scene>;
  sceneNodes: Record<EntityId, SceneNode>;
  experiments: Record<EntityId, Experiment>;
  annotations: Annotation[];
  projectionPresets: ProjectionPreset[];
  sessionSummaries: Partial<SimulationSession>[];
}

export interface MigrationMetadata {
  fromVersion: string;
  toVersion: string;
  appliedAt: string;
  migrationIds: string[];
  warnings: string[];
}
```

### 12.1 Migration kuralları

- Migration'lar forward-only'dir (geriye migration yok)
- Eski dosyalar immutable kalır (üzerine yazılmaz, yeni dosya oluşturulur)
- Her migration dry-run modunda test edilebilir
- Migration sonunda rapor üretilir

---

## 13. Backend Abstraction

```typescript
// packages/core/src/backend.ts

export interface ComputeBackend {
  backendId: BackendId;
  displayName: string;
  available: boolean;

  canRun(pluginId: PluginId): boolean;
  estimateCost(experiment: Experiment): ExecutionCostEstimate;
  executeJob(spec: JobSpec): Promise<JobResult>;
  reportDiagnostics(): BackendDiagnostics;
  cancel(jobId: EntityId): void;
}

export interface JobSpec {
  jobId: EntityId;
  sessionId: EntityId;
  pluginId: PluginId;
  initialState: PhysicsStateEnvelope;
  evolutionConfig: EvolutionConfig;
  interactionChain: InteractionStep[];
}

export interface JobResult {
  jobId: EntityId;
  finalState: PhysicsStateEnvelope;
  snapshots: PhysicsStateEnvelope[];
  diagnostics: Record<string, unknown>;
  success: boolean;
  error: SessionError | null;
}
```

### 13.1 Backend seçim sırası

1. Plugin uyumluluğu (plugin hangi backend'leri destekliyor)
2. Kullanıcı tercihi (explicit seçim)
3. Exactness gereksinimi (exact → ts-dense veya native-rust)
4. Maliyet tahmini (büyük sistem → sparse veya native)
5. Platform kullanılabilirliği (native-rust sadece native build'de)

---

## 14. Projection Cache

```typescript
// packages/projection/src/cache.ts

// Cache key oluşturma kuralı:
function buildCacheKey(request: ProjectionRequest, stateHash: string): string {
  return [
    request.pluginId,
    request.projectionKind,
    stateHash,
    JSON.stringify(sortKeys(request.projectionParams)),
    PROJECTION_SCHEMA_VERSION,
  ].join("::");
}

// Cache politikası:
// - Aynı key → cache hit, yeniden hesaplama yok
// - Volumetric data → lazy load veya reduced resolution
// - Cache source session metadata'dan kopmaz
// - Session dispose edilince ilgili cache temizlenir
```

---

## 15. Exactness ve Approximation Şeffaflığı

Her simülasyon çıktısı şu etiketi **zorunlu** taşır:

```
EXACT              → tam matematiksel doğruluk
APPROXIMATE        → kontrollü yaklaşım (family ve varsayımlar açık)
HYBRID             → karışık (bazı adımlar exact, bazıları approximate)
VISUALIZATION-ONLY → gerçek fiziksel hesap değil, görsel temsil
```

UI bu etiketi **her zaman gösterir.** Gizleme mekanizması yoktur.

---

## 16. Implementation Sırası

Bu sıra kesindir. Bir aşama tamamlanmadan bir sonraki başlamaz.

### Faz 0 — Temel İskelet

**Hedef:** Uygulama açılır, panel layout görünür, boş 3D viewport render eder.

- [ ] pnpm monorepo kurulumu
- [ ] Tauri + React + TypeScript + Vite app skeleton
- [ ] `shared-schema` paketi: tüm interface'ler (no logic, only types)
- [ ] Zustand store'ların boş slice'ları
- [ ] Panel layout sistemi (boş paneller)
- [ ] Boş Three.js viewport (sadece kamera ve grid)
- [ ] Worker iletişim kanalı (ping/pong testi)

**Done kriteri:** `pnpm dev` çalışır, uygulama penceresi açılır, boş sahne görünür.

---

### Faz 1 — Platform Omurgası

**Hedef:** Kullanıcı workspace ve experiment oluşturabilir, kaydedebilir.

- [ ] `core` paketi: plugin registry boş
- [ ] `persistence` paketi: workspace save/load (JSON)
- [ ] `scene` paketi: scene node CRUD
- [ ] `experiment` paketi: experiment definition CRUD
- [ ] `historyStore`: command/undo/redo
- [ ] Scene inspector paneli
- [ ] Experiment editör paneli

**Done kriteri:** Workspace oluştur → experiment ekle → kaydet → kapat → aç → deney hala orada.

---

### Faz 2 — İlk Physics Plugin (qubit-core)

**Hedef:** Tek ve çift qubit deneyleri gerçekten çalışır.

- [ ] `math` paketi: Complex, Matrix, statevector ops
- [ ] `plugin-sdk`: PhysicsPlugin interface
- [ ] `plugins/qubit-core`:
  - statevector state
  - X, Y, Z, H, S, T gates
  - Rx, Ry, Rz parametrik gates
  - CNOT (2-qubit)
  - basis measurement
  - expectation value
  - BlochRenderData projection
  - AmplitudeBarRenderData projection
- [ ] `worker-runtime`: plugin host + message handler
- [ ] `simulation` paketi: session lifecycle
- [ ] `render-2d`: amplitude bar chart adapter

**Done kriteri:** |0⟩ → H → CNOT → measure. Bloch sphere ve amplitude bars doğru gösteriyor.

---

### Faz 3 — Görselleştirme Katmanı

**Hedef:** Aynı olguyu birden fazla temsille görmek.

- [ ] `render-3d`: Bloch sphere adapter (Three.js)
- [ ] `render-2d`: phase map, matrix heatmap adapters
- [ ] Scene proxy sistemi: qubit-sphere proxy
- [ ] Measurement console paneli
- [ ] History/replay paneli
- [ ] Experiment karşılaştırma (compare overlay)

**Done kriteri:** Aynı qubit'i Bloch sphere + amplitude bars + phase map ile aynı anda görüyorum.

---

### Faz 4 — Wave Grid Engine

**Hedef:** Sürekli sistem deneyleri.

- [ ] `plugins/wave-grid`:
  - 1D grid wavefunction
  - Schrödinger time stepping (split-step Fourier)
  - potential editor support
  - interference, tunneling presets
  - DensityHeatmapRenderData
  - VolumeDensityRenderData (2D için)
- [ ] `render-2d`: density heatmap adapter
- [ ] `render-3d`: 2D wave volume adapter

**Done kriteri:** Gaussian dalga paketi potansiyel bariyerden tünelliyor, animasyonlu görüntüleniyor.

---

### Faz 5 — 3D Spatial Layer

**Hedef:** Blender benzeri keşif hissi başlıyor.

- [ ] Full scene camera controls (orbit, pan, zoom)
- [ ] Spatial proxy sistemi genişletilmesi
- [ ] entanglement-link proxy
- [ ] measurement-probe gizmo
- [ ] field-cloud proxy (wave grid için)
- [ ] 3D viewport içinde projection binding

**Done kriteri:** 3D sahnede qubit'leri yerleştirebiliyor, aralarındaki dolanıklığı görsel olarak izleyebiliyorum.

---

### Faz 6 — Open Quantum Systems

**Hedef:** Gerçekçi gürültülü sistemler.

- [ ] `plugins/open-quantum`:
  - density matrix state
  - Lindblad stepping
  - depolarizing/dephasing channels
  - purity metric
  - decoherence timeline
- [ ] `render-2d`: density matrix heatmap, purity timeline

**Done kriteri:** Decoherence etkisi Bloch sphere'in küçülmesiyle görülüyor.

---

### Faz 7+ — İleri Domain'ler

- `plugins/manybody-approx`: tensor sketch, mean-field
- `plugins/field-lattice`: lattice configurations
- Native Rust backend (Tauri commands)
- Python research bridge (Pyodide veya sidecar)
- Experiment scripting API
- Parameter sweep dashboard

---

## 17. Planlanan Plugin'ler Özeti

| Plugin | Domain | Faz | State Tipi |
|--------|--------|-----|------------|
| qubit-core | finite-hilbert | 2 | statevector |
| wave-grid | wavefunction-grid | 4 | grid-wavefunction |
| open-quantum | open-quantum | 6 | density-matrix |
| manybody-approx | approximate-many-body | 7+ | approximate-composite |
| field-lattice | field-lattice | 7+ | lattice-field |

---

## 18. Runtime Topolojisi

```
┌─────────────────────────────────────────────────────────┐
│                    UI Runtime (Main Thread)              │
│  React components, panel system, command dispatch,       │
│  Three.js render, store subscriptions                    │
└──────────────────────┬──────────────────────────────────┘
                       │ store actions / direct calls
┌──────────────────────▼──────────────────────────────────┐
│                   App Runtime (Main Thread)              │
│  Zustand stores, workspace coordination,                 │
│  plugin registry proxy, session metadata                 │
└──────────────────────┬──────────────────────────────────┘
                       │ structured WorkerMessage protocol
┌──────────────────────▼──────────────────────────────────┐
│              Simulation Worker Runtime (Worker Thread)   │
│  Physics plugin execution, projection generation,        │
│  snapshot production, measurement execution              │
└──────────────────────┬──────────────────────────────────┘
                       │ Tauri commands (Faz 2+)
┌──────────────────────▼──────────────────────────────────┐
│              Native Runtime (Tauri / Rust) [Faz 2+]     │
│  High-performance solvers, memory-intensive computation  │
└─────────────────────────────────────────────────────────┘
```

---

## 19. Test Stratejisi

### 19.1 Test katmanları

| Katman | Ne test edilir | Araç |
|--------|---------------|------|
| Schema | Zod validations | Vitest |
| Math | Complex ops, matrix correctness | Vitest |
| Plugin contract | Her plugin SDK conformance'ını geçmeli | Vitest |
| Physics correctness | Bell state fidelity, unitarity, norm preservation | Vitest + golden |
| Worker protocol | Message round-trip, error scenarios | Vitest |
| Projection | Output format, cache behavior | Vitest |
| Persistence | Save/load round-trip, migration | Vitest |
| E2E | Tam deney akışı | Playwright |

### 19.2 Physics correctness testleri (zorunlu)

```typescript
// packages/testing/src/physics-correctness.ts

// Her qubit plugin için:
test("statevector norm preservation", () => {
  // |ψ|² = 1 her adımda korunmalı
});

test("unitary gate preserves norm", () => {
  // U†U = I
});

test("Bell state entanglement", () => {
  // (|00⟩ + |11⟩)/√2 doğru oluşturuluyor
});

test("measurement probability sum", () => {
  // Tüm outcome olasılıkları = 1
});
```

---

## 20. Geliştirici Araçları

Uygulama içinde erişilebilir dev panelleri:

- **Plugin Registry Inspector** — yüklü plugin'ler, capability'leri
- **Session Inspector** — aktif session detayları
- **Worker Message Log** — App↔Worker tüm mesajlar
- **Projection Cache Viewer** — cache hit/miss oranları
- **Diagnostics Console** — structured log stream

---

## 21. Dosya Uzantıları

| Uzantı | Format | İçerik |
|--------|--------|--------|
| `.uqsp` | JSON (gzip) | Workspace dosyası |
| `.uqsp-session` | JSON | Simulation session summary |
| `.uqsp-snapshot` | Binary | Physics state snapshot |
| `.uqsp-preset` | JSON | Experiment preset |

---

## 22. AI Araç Direktifleri

**AI code araçları (Cursor, Claude Code, Gemini, vb.) bu belgeyi okurken şunu bilmeli:**

1. Herhangi bir type/interface tanımı bu belgede yoksa **icat etme**, implementasyonu durdur ve sor.
2. Bir bounded context'e ait kodu başka context'in paketine yazma.
3. Worker thread'de UI store'a doğrudan erişme — sadece message protocol kullan.
4. Render adapter'dan physics plugin'e doğrudan referans verme.
5. `exactnessMode` field'ını hiçbir zaman response'dan çıkarma veya default bırakma.
6. Scene node'u physics state olarak işleme.
7. Projection'ı hesaplamadan render etmeye çalışma.
8. Yeni bir physics domain eklerken her zaman `plugin-sdk/PhysicsPlugin` interface'ini implement et.
9. Belirsiz bir durum varsa — özellikle state-scene-projection sınırları konusunda — bu belgeyi önce oku, sonra kodu yaz.
10. Implementation sırasına uy. Faz 2 tamamlanmadan Faz 4 kodu yazma.

---

## 23. Glossary

| Terim | Tanım |
|-------|-------|
| **State** | Fiziksel sistemin matematiksel iç temsili. Worker'da yaşar. |
| **Scene** | Kullanıcı-facing görsel nesneler. UI'da yaşar. |
| **Projection** | State'den türetilmiş, render'a hazır normalize edilmiş veri. |
| **Render** | Projection datasını görsel çıktıya dönüştürme işlemi. |
| **Plugin** | Belirli bir fizik domain'i implement eden modül. |
| **Backend** | Plugin'in hesaplamayı çalıştırdığı motor (ts-dense, native-rust, vs.). |
| **Session** | Bir deneyin tek bir çalıştırılmasının sonuç kaydı. |
| **Snapshot** | Belirli bir adımdaki physics state'in kaydedilmiş kopyası. |
| **Exactness** | Hesaplamanın tam mı yoksa yaklaşık mı olduğunun etiketi. |
| **Proxy** | 3D sahnede physics entity'i temsil eden görsel nesne. |
| **Workspace** | Tüm kullanıcı çalışmasının kök kapsayıcısı. |
| **Experiment** | Çalıştırılabilir fizik deney tanımı. |

---

*UQSP Master Reference Document v1.0 — Bu belge projenin tek gerçek kaynağıdır.*
