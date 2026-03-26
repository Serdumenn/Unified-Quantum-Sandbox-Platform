import React from 'react';
import type { SceneProxy, DensityHeatmapRenderData } from '@uqsp/shared-schema';
import { useSimulationStore } from '../../../stores/simulationStore';
import { BlochSphere } from '../BlochSphere';
import { WaveVolume3D } from '../WaveVolume3D';
import { EntanglementLink } from './EntanglementLink';
import { MeasurementProbe } from './MeasurementProbe';
import { ProbabilityHistogram } from '../ui/ProbabilityHistogram';

export const ProxyRouter: React.FC<{ proxy: SceneProxy }> = ({ proxy }) => {
  const projectionData = useSimulationStore(state => state.projectionData);
  const rawData = proxy.projectionBinding ? projectionData[proxy.projectionBinding] : null;

  const pos = proxy.transform.position;
  
  switch (proxy.proxyKind) {
    case 'amplitude-ui':
      return <ProbabilityHistogram rawData={rawData} />;
    case 'qubit-sphere':
      const blochData = rawData as { theta: number, phi: number } | null;
      return (
        <group position={pos} scale={proxy.transform.scale}>
          <BlochSphere 
            theta={blochData?.theta ?? Math.PI/2} 
            phi={blochData?.phi ?? 0} 
            proxyId={proxy.proxyId}
          />
        </group>
      );
    case 'field-cloud':
      const waveData = rawData as DensityHeatmapRenderData | null;
      return (
        <group position={pos} scale={proxy.transform.scale}>
          {waveData && <WaveVolume3D data={waveData} />}
        </group>
      );
    case 'entanglement-link':
      return <EntanglementLink proxy={proxy} />;
    case 'measurement-probe':
      return <MeasurementProbe proxy={proxy} />;
    default:
      return null;
  }
};
