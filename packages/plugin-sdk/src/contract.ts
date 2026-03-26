import type { 
  PluginId, DomainFamily, StateKind, ProjectionKind, MeasurementKind,
  PhysicsStateEnvelope, InteractionStep, ProjectionConfig, MeasurementConfig, MeasurementRecord
} from '@uqsp/shared-schema';

export interface PluginManifest {
  id: PluginId;
  name: string;
  version: string;
  domainFamily: DomainFamily;
  supportedStateKinds: StateKind[];
  supportedProjections: ProjectionKind[];
  supportedMeasurements: MeasurementKind[];
  gates: string[];
}

export interface PhysicsPlugin {
  getManifest(): PluginManifest;
  
  // Lifecycle
  createInitialState(numQubits?: number, config?: any): PhysicsStateEnvelope;

  // Evolution
  applyInteraction(state: PhysicsStateEnvelope, interaction: InteractionStep): PhysicsStateEnvelope;

  // Measurement
  measure(state: PhysicsStateEnvelope, config: MeasurementConfig): MeasurementRecord;

  // Rendering
  project(state: PhysicsStateEnvelope, config: ProjectionConfig): unknown;
}
