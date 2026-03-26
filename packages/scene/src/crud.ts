import type { EntityId, Scene, SceneNode } from '@uqsp/shared-schema';

export class SceneManager {
  private scenes = new Map<EntityId, Scene>();
  private nodes = new Map<EntityId, SceneNode>();

  createScene(name: string): Scene {
    const scene: Scene = {
      id: crypto.randomUUID(),
      name,
      nodeIds: [],
      cameraStates: [],
      viewportLayout: { mode: "single", panels: [] },
      annotationIds: [],
      linkedExperimentIds: [],
      renderConfig: { postProcessing: false }
    };
    this.scenes.set(scene.id, scene);
    return scene;
  }

  getScene(id: EntityId): Scene | undefined { return this.scenes.get(id); }
}
