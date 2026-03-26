import { create } from 'zustand';
import type { EntityId, SceneProxy } from '@uqsp/shared-schema';

interface SceneStore {
  proxies: Record<EntityId, SceneProxy>;
  activeCameraId: EntityId | null;
  
  addProxy: (proxy: SceneProxy) => void;
  updateProxyTransform: (id: EntityId, transform: SceneProxy['transform']) => void;
  removeProxy: (id: EntityId) => void;
  clearProxies: () => void;
}

export const useSceneStore = create<SceneStore>()((set) => ({
  proxies: {},
  activeCameraId: null,

  addProxy: (proxy) => set((state) => ({ proxies: { ...state.proxies, [proxy.proxyId]: proxy } })),
  updateProxyTransform: (id, transform) => set((state) => {
    const p = state.proxies[id];
    if (!p) return state;
    return { proxies: { ...state.proxies, [id]: { ...p, transform } } };
  }),
  removeProxy: (id) => set((state) => {
    const { [id]: removed, ...rest } = state.proxies;
    return { proxies: rest };
  }),
  clearProxies: () => set({ proxies: {} })
}));
