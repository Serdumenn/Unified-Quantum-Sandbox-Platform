import type { ProjectionConfig } from '@uqsp/shared-schema';

export interface AmplitudeBarData {
  basisState: string;
  probability: number;
  phase: number;
}

export function parseAmplitudeProjection(payload: unknown): AmplitudeBarData[] {
  return payload as AmplitudeBarData[];
}
