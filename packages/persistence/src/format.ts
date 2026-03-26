import type { 
  EntityId, Workspace, Scene, SceneNode, Experiment, 
  Annotation, ProjectionPreset, SimulationSession, PluginId 
} from '@uqsp/shared-schema';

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
