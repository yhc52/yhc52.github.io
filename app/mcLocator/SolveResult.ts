import type { Vector2 } from '~/math/Vector2';

export enum ResultStatus {
  Success, Warning, Error
}

export interface SolveResult {
  status: ResultStatus;
  reason: string;
  tip: string;
  positions: Vector2[];
}
