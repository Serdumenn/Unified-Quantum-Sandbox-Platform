import { EntityId, DomainFamily, PluginId, ExactnessMode, StateKind, BackendId, ProjectionKind, MeasurementKind } from "./primitives";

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

export interface ProjectionPreset {
  id: EntityId;
  name: string;
}

export interface Annotation {
  id: EntityId;
  content: string;
}

export interface UserSettings {
  theme: string;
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

export interface SceneRenderConfig {
  postProcessing: boolean;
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
