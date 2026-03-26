# UQSP Platform Tasks

- [x] Initial Context Gathering (Read `UQSP_MASTER_REFERENCE.md`)
- [x] Analyze and Summarize Project Vision
- [x] Define initial architectural roadmap based on Master Document

## Phase 0: Basic Skeleton
- [x] Initialize pnpm workspaces and root configs
- [x] Scaffold `shared-schema` package with core types
- [/] Scaffold Tauri + React 18 + Vite app inside `apps/desktop`
- [x] Initialize Zustand empty stores
- [x] Build basic UI Layout and empty 3D viewport (Three.js)
- [x] Implement Worker message protocol and ping/pong channel

## Phase 1: Platform Backbone
- [x] Implement `core` plugin registry skeleton
- [x] Implement `persistence` workspace load/save
- [x] Implement Scene and Experiment CRUD logic
- [x] Implement `historyStore` for undo/redo commands

## Phase 0 Review
- **Architecture**: Successfully scaffolded monorepo (`shared-schema`, `apps/desktop`, `worker-runtime`) using `pnpm workspaces`.
- **Typing Integrity**: `shared-schema` established and enforces `verbatimModuleSyntax` via `import type`.
- **State Management**: Empty Zustand stores configured securely with strict type schemas.
- **Verification**: Scaffolded Tauri Rust/React/Vite frontend without any lint or compilation errors (verified via `pnpm -r build` workspace-wide success).

## Phase 1 Review
- **Plugin Registry**: Skeleton registry instance initialized in `packages/core`.
- **Persistence**: `WorkspaceFile` serialization JSON schema created with forward-compatible semantic versioning in `packages/persistence`.
- **Entity Managers**: Created `SceneManager` and `ExperimentManager` to abstract state CRUD logic into independent modules (`packages/scene`, `packages/experiment`).
- **History Store**: The `Command` payload architecture integrated into `apps/desktop/src/stores/historyStore.ts` supporting generic undo/redo tracking.
- **Verification**: `pnpm -r build` returned 0 errors across 8 total workspace modules proving no cyclic dependencies or structural infractions.

## Phase 2: First Physics Plugin (qubit-core)
- [x] Implement `math` package (Complex numbers, Matrix ops, Statevector)
- [x] Implement `plugin-sdk` package (PhysicsPlugin interface)
- [x] Implement `plugins/qubit-core` (Statevector, Gates, Measurement, Projections)
- [x] Update `worker-runtime` to host plugins and handle simulate messages
- [x] Implement `simulation` package for session lifecycle implementation
- [x] Implement `render-2d` for Amplitude Bar chart adapter

## Phase 2 Review
- **Math Architecture**: Created generic `Complex`, `Matrix` (w/ Kronecker product), and `Statevector`.
- **Plugin Infrastructure**: Abstracted strictly typed `PhysicsPlugin` and `PluginManifest` into `plugin-sdk`.
- **First Physics Module**: Wrote `qubit-core` defining Pauli, Hadamard, and CNOT operations mapping to generic `Statevector` array transformations.
- **Worker Pipeline**: Updated `simulation` UI orchestration package and `worker-runtime` node to strictly process SharedSchema payloads and load `qubit-core`.
- **Verification**: Analyzed quantum physical exactness via new Vitest suite ensuring probability boundaries are preserved during entanglement (CNOT Bell States). Monorepo `pnpm build` validated across all 13 discrete modular sub-packages with zero typing issues.

## Phase 3: UI and State Integration
- [x] Implement Bloch Sphere 3D Component (React Three Fiber)
- [x] Implement Amplitude Bar 2D Component
- [x] Build Main Toolbar & Core Layout panels
- [x] Integrate React UI with `simulationStore` and Worker
- [x] Integrate command pattern into UI (Undo/Redo buttons)

## Phase 3 Review
- **3D Visualization**: Rendered a `BlochSphere` component using `@react-three/fiber` embedding translucent spheres, directional axes, and dynamic state vectors mapped to the spherical rotation matrices.
- **2D Amplitude UI**: Scaffolded `AmplitudeBars` iterating over theoretical probability layouts and injecting scalable HTML grids utilizing intuitive color hues parsed symmetrically.
- **Top-Level Shell Management**: Designed a foundational `Toolbar` encapsulating macro environment interaction functions integrating the primary history queue.
- **Store & Core Binding**: Initialized the `globalSimulationManager` inside the React Application root, bootstrapping the Background Web Worker natively. Intercepted abstract event emissions originating from the background processes mapping them instantly into `simulationStore` resolving any standard component-drilling boundaries seamlessly.

## Phase 4: Wave Grid Engine (Continuous System)
- [x] Implement `fourier` math utility in `packages/math` (1D FFT implementation)
- [x] Implement `plugins/wave-grid` (Grid-based Wavefunction simulator)
- [x] Integrate Split-step Fourier timeline evolution functionality
- [x] Implement `render-2d` density heatmap adapter
- [x] Implement `render-3d` volume density adapter

## Phase 4 Review
- **Wave Mathematics**: Implemented a lightweight Radix-2 1D Fast Fourier Transform (`Fourier`) resolving spatial-to-momentum domain mapping reversibly.
- **Wave-Grid Simulator**: Bootstrapped `WaveGridPlugin` bridging physics to continuous properties. Evolution loops rapidly compute dynamics strictly exploiting exponentiated Kinetic and Potential discrete grids sequentially via Split-Step method.
- **Topographic UI Volumes**: Injected `WaveVolume3D`, procedurally extracting abstract probability arrays constructing volumetric terrains seamlessly mapped by reactive Three.js `BufferGeometry`. 
- **Telemetry Bridging**: Exported real-time 1D Density arrays out of background process streams directly painting gradient heatmaps into upper canvas panels.

## Phase 5: 3D Spatial Layer
- [x] Establish SceneProxy schema handling inside Zustand `sceneStore`
- [x] Implement proxy routing engine in `Viewport3D`
- [x] Build `EntanglementLink` 3D bezier connection map
- [x] Build `MeasurementProbe` wireframe gizmo
- [x] Bind Toolbar to inject simulated spatial proxy arrays

## Phase 5 Review
- **Spatial Object Proxies**: Transitioned the platform towards a generic `sceneStore` schema mapping unified 3D `SceneProxy` instances identically regardless of physics engine origins.
- **Dynamic Render Architecture**: Upgraded `Viewport3D` scaling natively from hardcoded static `<BlochSphere>` layouts into scalable `<ProxyRouter>` factories, matching arbitrary meshes dynamically to generic nodes.
- **Application Linking**: Attached specific array instantiation sequences directly into UI tools allowing multi-node spatial injection upon triggering discrete or continuous scenarios flawlessly.

## Phase 6: Persistence & Data Pipeline
- [x] Implement `packages/persistence/src/io.ts` storage layer
- [x] Implement `packages/persistence/src/serialize.ts` unification serializers
- [x] Build `workspaceStore` mapping save/load dispatches across stores
- [x] Build `Sidebar` layout with Save/Load buttons

## Phase 6 Review
- **Agnostic Serialization IO**: Implemented `packages/persistence` extracting generic blob constructors and anchor downloads simulating `.uqsp` file systems natively bypassing missing Rust fs APIs.
- **Hydration Interceptors**: Constructed `workspaceStore` bridging discrete zustand slice aggregates (scenes, sessions) packing standard JSON workspace schemas seamlessly without risking topology loss.
- **Save/Load UI Controllers**: Attached the `Sidebar` layer on the main layout injecting persistent hardware interaction allowing snapshot restoring natively in real-time.

## Phase 7: Developer Tools
- [x] Create `DevToolsPanel.tsx` layout and tab system
- [x] Implement `PluginInspector` displaying simulation capabilities
- [x] Implement `SessionInspector` mapping raw Zustand simulation store
- [x] Implement `DiagnosticConsole` logger mock
- [x] Inject DevTools toggler into `MainLayout` or `Toolbar`

## Phase 7 Review
- **Diagnostic Console**: Created a scalable Zustand-based unified streaming log buffer tracking system messages cleanly natively.
- **Inspector Dashboards**: Built `PluginInspector` identifying modular bounds natively and `SessionInspector` extracting raw active simulation parameters into formatted JSON previews dynamically.
- **UI Integration**: Injected a persistent, collapsible floating Developer Tools overlay universally accessible on the core Desktop MainLayout.

## Phase 8: Interactive Circuit Sandbox (The "Wow" Factor)
- [x] Build `circuitStore` tracking dynamic qubits and gate chains
- [x] Connect `compileAndRun` pipeline to auto-generate `Experiment` objects instantly
- [x] Add R3F `onClick` Raycasting to `BlochSphere` meshes selecting entities
- [x] Build floating `@react-three/drei` `<Html>` Gate Context Menu over selected Qubits
- [x] Update `Sidebar` introducing Spawner controls ('Add Qubit', 'Clear Circuit')

## Phase 8 Sandbox Review
- **Dynamic Topology Spawner**: Embedded a native Circuit Store mapping "Add Qubit" clicks into perfectly spaced Bloch Spheres instantly loaded into the simulation memory space via real-time experiments.
- **Raycast Selection Engine**: Intercepted WebGL `onClick` pointers via `@react-three/fiber` mapping the intersection logic into glowing bounds (`emissive=0.6`) highlighting spheres dynamically.
- **Holographic Circuit Builder**: Projected floating HTML dom elements directly into the 3D local coordinate spaces allowing localized Hadamard and Pauli clicks to instantly restructure the engine states seamlessly within fractions of a second simulating a live quantum computer.

## Phase 9: The Ultimate Educational Experience (User Request)
- [x] Build `ProbabilityHistogram` component listening to System Level amplitudes tracking |00>, |11> collapses.
- [x] Build `EntanglementConnection` drawing responsive spatial 3D Beziers bridging dynamically interacting Qubits.
- [x] Overhaul `BlochSphere` vector snapping into `useFrame` slerp-driven spatial rotation animations mapping temporal physics smoothly.
- [x] Implement `WavePacketDrawer` allowing cursor driven 2D potential field maps tunneling live Schrodinger waves across grids.
