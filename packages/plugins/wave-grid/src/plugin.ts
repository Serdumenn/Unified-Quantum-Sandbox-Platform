import type {
  PhysicsPlugin, PluginManifest
} from '@uqsp/plugin-sdk';
import type {
  PhysicsStateEnvelope, InteractionStep, MeasurementConfig,
  MeasurementRecord, ProjectionConfig
} from '@uqsp/shared-schema';
import { Complex, Fourier } from '@uqsp/math';

export class WaveGridPlugin implements PhysicsPlugin {
  getManifest(): PluginManifest {
    return {
      id: "uqsp.wave.grid",
      name: "Wave Grid Engine",
      version: "1.0.0",
      domainFamily: "wavefunction-grid",
      supportedStateKinds: ["grid-wavefunction"],
      supportedProjections: ["density-heatmap", "volume-density"],
      supportedMeasurements: ["expectation-value"],
      gates: ["EVOLVE_DT"]
    };
  }

  createInitialState(numQubits?: number, config?: any): PhysicsStateEnvelope {
    const N = config?.gridPoints || 512;
    const xMin = config?.xMin || -10;
    const xMax = config?.xMax || 10;
    const dx = (xMax - xMin) / N;
    const psi = new Array<Complex>(N);
    const x0 = config?.x0 || -3;
    const k0 = config?.k0 || 5;
    const sigma = config?.sigma || 0.5;

    let norm = 0;
    for (let i = 0; i < N; i++) {
      const x = xMin + i * dx;
      const env = Math.exp(-Math.pow(x - x0, 2) / (4 * sigma * sigma));
      const cx = new Complex(env * Math.cos(k0 * x), env * Math.sin(k0 * x));
      psi[i] = cx;
      norm += cx.magSq() * dx;
    }

    const invNorm = 1.0 / Math.sqrt(norm);
    for (let i = 0; i < N; i++) {
      psi[i] = psi[i].scale(invNorm);
    }

    const payload = { psi, N, xMin, xMax, dx };

    return {
      stateId: crypto.randomUUID(),
      stateKind: "grid-wavefunction",
      domainFamily: "wavefunction-grid",
      pluginId: "uqsp.wave.grid",
      exactnessMode: "approximate",
      version: "1.0",
      stepIndex: 0,
      payload,
      hash: "init",
      metadata: { systemSize: N, subsystems: [], approximationInfo: null }
    };
  }

  applyInteraction(state: PhysicsStateEnvelope, interaction: InteractionStep): PhysicsStateEnvelope {
    if (interaction.parameters?.name === "EVOLVE_DT") {
      const dt = Number(interaction.parameters?.dt) || 0.05;
      const payload = state.payload as { psi: Complex[]; N: number; xMin: number; xMax: number; dx: number };
      let psi = [...payload.psi];

      const V = Array.isArray(interaction.parameters?.potential)
        ? (interaction.parameters.potential as number[])
        : new Array(payload.N).fill(0);
      const M = 1;

      const kGrid = new Array(payload.N);
      const dk = 2 * Math.PI / (payload.xMax - payload.xMin);
      for (let i = 0; i < payload.N; i++) {
        const n = i < payload.N / 2 ? i : i - payload.N;
        kGrid[i] = n * dk;
      }

      const expV = V.map(v => {
        const phase = -v * dt / 2;
        return new Complex(Math.cos(phase), Math.sin(phase));
      });

      const expT = kGrid.map(k => {
        const kinetic = (k * k) / (2 * M);
        const phase = -kinetic * dt;
        return new Complex(Math.cos(phase), Math.sin(phase));
      });

      for (let i = 0; i < payload.N; i++) psi[i] = psi[i].mul(expV[i]);
      Fourier.transformInPlace(psi, false);
      for (let i = 0; i < payload.N; i++) psi[i] = psi[i].mul(expT[i]);
      Fourier.transformInPlace(psi, true);
      for (let i = 0; i < payload.N; i++) psi[i] = psi[i].mul(expV[i]);

      const transformedPayload = { ...payload, psi };

      return {
        ...state,
        stateId: crypto.randomUUID(),
        stepIndex: state.stepIndex + 1,
        payload: transformedPayload
      };
    }

    return state;
  }

  measure(state: PhysicsStateEnvelope, config: MeasurementConfig): MeasurementRecord {
    throw new Error('Measurement not implemented for continuous states');
  }

  project(state: PhysicsStateEnvelope, config: ProjectionConfig): unknown {
    const payload = state.payload as { psi: Complex[]; N: number; xMin: number; xMax: number; dx: number };
    const densityArray = new Float32Array(payload.N);
    for (let i = 0; i < payload.N; i++) densityArray[i] = payload.psi[i].magSq();

    return {
      projectionId: crypto.randomUUID(),
      requestId: config.id,
      projectionKind: "density-heatmap",
      sourceStateRef: { stateId: state.stateId, domainId: "wavefunction-grid", pluginId: "uqsp.wave.grid", sessionId: "", snapshotIndex: null },
      renderData: {
        kind: "density-heatmap",
        width: payload.N,
        height: 1,
        data: densityArray,
        xRange: [payload.xMin, payload.xMax],
        yRange: [0, 0]
      },
      diagnostics: { projectionKind: "density-heatmap", computeMs: 1, cacheHit: false, fallbackUsed: false, fallbackReason: null },
      cacheKey: "",
      version: "1.0",
      exactnessMode: "approximate"
    };
  }
}
