import { useEffect } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { Viewport3D } from './components/viewport/Viewport3D';
import { AmplitudeBars } from './components/viewport/AmplitudeBars';
import type { WorkerMessage } from '@uqsp/shared-schema';
import SimulationWorker from '@uqsp/worker-runtime/src/index.ts?worker';
import { globalSimulationManager } from '@uqsp/simulation';
import { useSimulationStore } from './stores/simulationStore';
import type { AmplitudeBarData } from '@uqsp/render-2d';
import type { DensityHeatmapRenderData } from '@uqsp/shared-schema';
import { DensityHeatmap } from './components/viewport/DensityHeatmap';

function App() {
  const setWorkerStatus = useSimulationStore(state => state._setWorkerStatus);
  const setProjectionData = useSimulationStore(state => state._setProjectionData);
  const projectionData = useSimulationStore(state => state.projectionData);

  useEffect(() => {
    // Scaffold Web Worker Thread
    const simulationWorker = new SimulationWorker();
    globalSimulationManager.attachWorker(simulationWorker);

    simulationWorker.onmessage = (e: MessageEvent<WorkerMessage>) => {
      const msg = e.data;
      if (msg.type === 'WORKER_READY') {
        setWorkerStatus("Worker is Ready!");
        console.log("[App] Worker Handshake Complete:", msg);
      } else if (msg.type === 'PROJECTION_READY') {
        const payload = msg.payload as any;
        if (payload?.result?.configId) {
          setProjectionData(payload.result.configId, payload.result.artifact.renderData);
        }
      }
    };

    const initMsg: WorkerMessage = {
      messageId: crypto.randomUUID(),
      correlationId: null,
      type: "INIT_WORKER",
      timestamp: new Date().toISOString(),
      payload: null
    };
    
    simulationWorker.postMessage(initMsg);

    return () => {
      simulationWorker.terminate();
    };
  }, [setWorkerStatus, setProjectionData]);

  const barData = (projectionData["proj-2"] as AmplitudeBarData[]) || [];
  const waveData = (projectionData["proj-3"] as DensityHeatmapRenderData) || null;

  return (
    <MainLayout>
      <Viewport3D />
      <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 20, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {barData.length > 0 && <AmplitudeBars data={barData} />}
        {waveData && <DensityHeatmap data={waveData} />}
      </div>
    </MainLayout>
  );
}

export default App;
