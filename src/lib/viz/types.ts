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

export type QueueKind = 'linear' | 'circular' | 'linked' | 'deque' | 'priority';

export interface QueueNode {
  value: number | string;
  state?: CellState;
  label?: string;
  priority?: number | string;
}

export interface VizCell {
  row: number;
  col: number;
  label?: string;
  state?: CellState;
}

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

export interface LLNode {
  id: string;
  value: number | string;
  address?: string;
  nextAddress?: string | null;
  prevAddress?: string | null;
  state?: CellState;
  pointers?: string[];
  highlightPointer?: string;
  isHead?: boolean;
  isTail?: boolean;
  isNew?: boolean;
  isDeleted?: boolean;
  isCycleEntry?: boolean;
}

export interface VizStep {
  array?: number[];
  states?: CellState[];
  nodes?: LLNode[];
  listType?: 'singly' | 'doubly' | 'circular';
  message: string;
  pointers?: VizPointer[];
  aux?: AuxArray[];
  comparisons?: number;
  swaps?: number;
  target?: number | string;
  found?: boolean;
  done?: boolean;
  stats?: VizStat[];
  // Stack visualization fields
  stack?: (number | string)[];
  stackStates?: CellState[];
  stackCapacity?: number;
  inputSummary?: string;
  operation?: string;
  // Queue visualization fields
  queue?: QueueNode[];
  queueKind?: QueueKind;
  queueCapacity?: number;
  frontIndex?: number | null;
  rearIndex?: number | null;
  dequeMode?: 'both' | 'input-restricted' | 'output-restricted';
  grid?: (number | string)[][];
  gridStates?: CellState[][];
  highlightCells?: VizCell[];
  treeLevels?: QueueNode[][];
  output?: string | number | (string | number)[];
  codeLine?: number;
}
