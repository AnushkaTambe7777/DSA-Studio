export type CellState =
  | 'default'
  | 'active'
  | 'compare'
  | 'swap'
  | 'sorted'
  | 'pivot'
  | 'found'
  | 'eliminated'
  | 'window'
  | 'min'
  | 'key'
  | 'visited';

export type PointerTone = 'blue' | 'green' | 'orange' | 'red';

export interface VizPointer {
  index: number;
  label: string;
  tone?: PointerTone;
}

export interface AuxArray {
  label: string;
  values: number[];
}

export interface VizStat {
  label: string;
  value: string | number;
}

export interface VizStep {
  array: number[];
  states: CellState[];
  message: string;
  pointers?: VizPointer[];
  aux?: AuxArray[];
  comparisons?: number;
  swaps?: number;
  target?: number;
  found?: boolean;
  done?: boolean;
  stats?: VizStat[];
}
