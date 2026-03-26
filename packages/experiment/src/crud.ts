import type { EntityId, Experiment, InitialStateConfig, PluginId, DomainFamily } from '@uqsp/shared-schema';

export class ExperimentManager {
  private experiments = new Map<EntityId, Experiment>();

  createExperiment(name: string, domainFamily: DomainFamily, pluginId: PluginId): Experiment {
    const exp: Experiment = {
      id: crypto.randomUUID(),
      name,
      domainFamily,
      pluginId,
      initialStateConfig: {} as InitialStateConfig, // To be populated by plugin defaults
      interactionChain: [],
      evolutionConfig: {
        mode: "discrete-steps",
        dt: 1,
        stepCount: 10,
        totalTime: 10,
        solverHints: {},
        stopConditions: [],
        snapshotPolicy: { type: "none" }
      },
      measurementConfigs: [],
      projectionConfigs: [],
      backendHints: { preferred: null, forbidden: [], fallbackAllowed: true },
      executionPolicy: {
        executionMode: "batch",
        exactnessPreference: "exact",
        backendPreference: null,
        reproducibilitySeed: null,
        diagnosticsLevel: "standard"
      },
      compareGroupId: null,
      branchMetadata: null,
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.experiments.set(exp.id, exp);
    return exp;
  }

  getExperiment(id: EntityId): Experiment | undefined {
    return this.experiments.get(id);
  }
}
