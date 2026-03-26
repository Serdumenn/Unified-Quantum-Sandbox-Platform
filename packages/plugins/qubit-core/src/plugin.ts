import type { PluginManifest, PhysicsPlugin } from '@uqsp/plugin-sdk';
import type {
  PhysicsStateEnvelope, InteractionStep, MeasurementConfig, MeasurementRecord, ProjectionConfig
} from '@uqsp/shared-schema';
import { Statevector, Complex } from '@uqsp/math';
import { GATES, CNOT } from './gates';

export class QubitCorePlugin implements PhysicsPlugin {
  getManifest(): PluginManifest {
    return {
      id: "uqsp.qubit.core",
      name: "Qubit Core Simulator",
      version: "1.0.0",
      domainFamily: "finite-hilbert",
      supportedStateKinds: ["statevector"],
      supportedProjections: ["amplitude-bars", "bloch"],
      supportedMeasurements: ["basis-projective", "expectation-value"],
      gates: ["X", "Y", "Z", "H", "CNOT"]
    };
  }

  createInitialState(numQubits: number = 1): PhysicsStateEnvelope {
    const sv = Statevector.createZeroState(numQubits);
    return {
      stateId: crypto.randomUUID(),
      stateKind: "statevector",
      domainFamily: "finite-hilbert",
      pluginId: "uqsp.qubit.core",
      exactnessMode: "exact",
      version: "1.0.0",
      stepIndex: 0,
      hash: "init-hash",
      payload: sv.data.map((c: Complex) => ({ r: c.r, i: c.i })),
      metadata: {
        systemSize: numQubits,
        subsystems: [],
        approximationInfo: null
      }
    };
  }

  applyInteraction(state: PhysicsStateEnvelope, interaction: InteractionStep): PhysicsStateEnvelope {
    const rawData = state.payload as { r: number; i: number }[];
    let sv = new Statevector(rawData.map(d => new Complex(d.r, d.i)));

    if (interaction.type === "gate" && interaction.parameters?.name === "H") {
      sv = sv.applyMatrix(GATES.H);
    } else if (interaction.type === "gate" && interaction.parameters?.name === "CNOT") {
      sv = sv.applyMatrix(CNOT);
    }

    return {
      ...state,
      stepIndex: state.stepIndex + 1,
      payload: sv.data.map((c: Complex) => ({ r: c.r, i: c.i }))
    };
  }

  measure(state: PhysicsStateEnvelope, config: MeasurementConfig): MeasurementRecord {
    return {
      recordId: crypto.randomUUID(),
      sessionId: "eval-session",
      measurementConfigId: config.id,
      measurementKind: config.measurementKind,
      target: config.target,
      basis: config.basis,
      outcomeData: { kind: "probability-distribution", outcomes: {} },
      diagnostics: {},
      timestamp: new Date().toISOString(),
      stepIndex: state.stepIndex
    };
  }

  project(state: PhysicsStateEnvelope, config: ProjectionConfig): unknown {
    const rawData = state.payload as { r: number; i: number }[];
    const numStates = rawData.length;
    const numQubits = Math.log2(numStates);

    if (config.projectionKind === "amplitude-bars") {
      const amplitudes = rawData.map((c, idx) => {
        const basisLabel = idx.toString(2).padStart(numQubits, '0');
        const probability = c.r * c.r + c.i * c.i;
        const phase = Math.atan2(c.i, c.r);
        return { basisLabel, real: c.r, imaginary: c.i, probability, phase };
      });
      return { kind: "amplitude-bars", basis: amplitudes.map(a => a.basisLabel), amplitudes };
    }

    if (config.projectionKind === "bloch") {
      let theta = Math.PI / 2;
      let phi = 0;

      if (numQubits === 1) {
        const p0 = rawData[0].r * rawData[0].r + rawData[0].i * rawData[0].i;
        const clampedP0 = Math.max(0, Math.min(1, p0));
        theta = 2 * Math.acos(Math.sqrt(clampedP0));

        const phase0 = Math.atan2(rawData[0].i, rawData[0].r);
        const phase1 = Math.atan2(rawData[1].i, rawData[1].r);
        phi = phase1 - phase0;
      } else {
        const targetQubitIdx = parseInt(config.sourceTarget?.replace('q', '') || '0');
        let p0Marginal = 0;
        for (let i = 0; i < numStates; i++) {
          if ((i & (1 << (numQubits - 1 - targetQubitIdx))) === 0) {
            p0Marginal += rawData[i].r * rawData[i].r + rawData[i].i * rawData[i].i;
          }
        }
        const clampedP0 = Math.max(0, Math.min(1, p0Marginal));
        theta = 2 * Math.acos(Math.sqrt(clampedP0));
        phi = 0;
      }

      return { theta, phi, kind: "bloch", qubitStates: [] };
    }

    return { kind: config.projectionKind, payload: "stub" };
  }
}
