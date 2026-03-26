import type { EntityId, ProjectionKind } from "./primitives";
import type { PhysicsStateRef, Transform3D } from "./workspace";

export interface SceneProxy {
  proxyId: EntityId;
  sourceRef: PhysicsStateRef | null;
  proxyKind: SceneProxyKind;
  transform: Transform3D;
  visualStyle: ProxyVisualStyle;
  interactionBindings: ProxyInteractionBinding[];
  projectionBinding: EntityId | null;
}

export type SceneProxyKind =
  | "qubit-sphere"      
  | "field-cloud"       
  | "operator-gizmo"   
  | "measurement-probe" 
  | "entanglement-link" 
  | "trajectory-trace"
  | "amplitude-ui"; 

export interface ProxyVisualStyle {
  color: string;
  opacity: number;
  wireframe: boolean;
  emissive: boolean;
  customMaterial: Record<string, unknown> | null;
}

export interface ProxyInteractionBinding {
  eventType: "click" | "drag" | "hover";
  action: string;
  params: Record<string, unknown>;
}

export interface SceneProxyHint {
  recommendedProxyKind: SceneProxyKind;
  suggestedProjectionKind: ProjectionKind;
  defaultStyle: ProxyVisualStyle;
}
