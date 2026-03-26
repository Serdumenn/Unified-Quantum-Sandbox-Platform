import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import { useSceneStore } from '../../stores/sceneStore';
import { ProxyRouter } from './proxies/ProxyRouter';
import { WavePacketDrawer } from './ui/WavePacketDrawer';

export const Viewport3D: React.FC = () => {
  const proxies = useSceneStore(state => state.proxies);

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      <Canvas camera={{ position: [2.5, 2.5, 5.0], fov: 45 }}>
        <color attach="background" args={['#111111']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        {Object.values(proxies).map(proxy => (
          <ProxyRouter key={proxy.proxyId} proxy={proxy} />
        ))}

        <WavePacketDrawer />

        <Grid infiniteGrid fadeDistance={20} cellColor="#333333" sectionColor="#555555" />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
};
