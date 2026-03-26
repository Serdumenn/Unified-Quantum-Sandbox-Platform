import type { PluginId, DomainFamily } from '@uqsp/shared-schema';

export interface DiscoveredPlugin {
  id: PluginId;
  name: string;
  domainFamily: DomainFamily;
  status: "discovered" | "warmup" | "ready" | "error";
  capabilities: string[];
}

export class PluginRegistry {
  private plugins = new Map<PluginId, DiscoveredPlugin>();

  register(plugin: DiscoveredPlugin) {
    this.plugins.set(plugin.id, plugin);
  }

  getPlugin(id: PluginId): DiscoveredPlugin | undefined {
    return this.plugins.get(id);
  }

  getAllPlugins(): DiscoveredPlugin[] {
    return Array.from(this.plugins.values());
  }

  async discoverAll(): Promise<void> {
    console.log("[PluginRegistry] Discovery phase started... no bundled plugins yet in Phase 1.");
    // Faz 1 için stub. İlerleyen fazlarda dynamic bundle plugin injection eklenebilir.
  }
}

// Global registry instance
export const globalRegistry = new PluginRegistry();
