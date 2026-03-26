import { create } from 'zustand';
import type { Workspace, SceneProxy } from '@uqsp/shared-schema';
import { useSceneStore } from './sceneStore';
import { useSimulationStore } from './simulationStore';
import { downloadWorkspace, uploadWorkspace, serializeWorkspace, deserializeWorkspace } from '@uqsp/persistence';

interface WorkspaceStore {
  activeWorkspace: Workspace | null;
  saveWorkspace: () => Promise<void>;
  loadWorkspace: () => Promise<void>;
}

export const useWorkspaceStore = create<WorkspaceStore>()((set) => ({
  activeWorkspace: null,

  saveWorkspace: async () => {
    const sceneState = useSceneStore.getState();
    const simState = useSimulationStore.getState();

    const rawMockExport = {
        id: crypto.randomUUID(),
        name: "Unified Quantum Sandbox Save",
        schemaVersion: "1.0.0",
        appVersion: "1.0.0",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        scenes: [], experiments: [], templates: [], pluginRequirements: [], projectionPresets: [], savedRunIds: [], annotations: [],
        userSettings: { theme: 'dark' },
        
        _injectedProxies: sceneState.proxies,
        _injectedSimulations: simState.sessions,
        _injectedActiveSession: simState.activeSessionId
    };

    const dataString = serializeWorkspace(rawMockExport as unknown as Workspace);
    downloadWorkspace(`my_experiment.uqsp`, dataString);
  },

  loadWorkspace: async () => {
    try {
      const dataString = await uploadWorkspace();
      const payload = deserializeWorkspace(dataString) as any;

      const sceneStore = useSceneStore.getState();
      
      sceneStore.clearProxies();
      if (payload._injectedProxies) {
        Object.values(payload._injectedProxies).forEach(proxy => sceneStore.addProxy(proxy as SceneProxy));
      }

      useSimulationStore.setState({
         sessions: payload._injectedSimulations || {},
         activeSessionId: payload._injectedActiveSession || null
      });

      set({ activeWorkspace: payload as unknown as Workspace });
      console.log("Successfully hydrated global topologies from workspace blob natively.");
      
    } catch (e) {
      console.error("Workspace Load aborted natively via DOM errors:", e);
    }
  }
}));
