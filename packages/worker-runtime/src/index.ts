import type { WorkerMessage } from '@uqsp/shared-schema';
import { globalRegistry } from '@uqsp/core';
import { QubitCorePlugin } from '@uqsp/plugin-qubit-core';
import { WaveGridPlugin } from '@uqsp/plugin-wave-grid';

// Eager load core plugins for Phase 2
const qubitPlugin = new QubitCorePlugin();
globalRegistry.register({
  id: "uqsp.qubit.core",
  name: "Qubit Core Simulator",
  domainFamily: "finite-hilbert",
  status: "ready",
  capabilities: ["statevector"]
});
const waveGridPlugin = new WaveGridPlugin();
globalRegistry.register({
  id: "uqsp.wave.grid",
  name: "Wave Grid Engine",
  domainFamily: "wavefunction-grid",
  status: "ready",
  capabilities: ["grid-wavefunction"]
});

onmessage = async (e: MessageEvent<WorkerMessage>) => {
  const msg = e.data;
  console.log("[Worker] Received:", msg.type);

  if (msg.type === "INIT_WORKER") {
    postMessage({
      messageId: crypto.randomUUID(),
      correlationId: msg.messageId,
      type: "WORKER_READY",
      timestamp: new Date().toISOString(),
      payload: { version: "1.0.0", capabilities: ["simulate", "project"] }
    } as WorkerMessage<{version: string, capabilities: string[]}>);
  } else if (msg.type === "START_SESSION") {
    // Phase 2 mock handler
    console.log("[Worker] Session started");
  } else if (msg.type === "STEP_SESSION") {
    console.log("[Worker] Stepped session");
  }
};
