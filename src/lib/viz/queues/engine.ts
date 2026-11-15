import type { CellState, QueueKind, QueueNode, VizStat, VizStep } from '../types';

export const qNode = (value: number | string, state?: CellState, extra?: Partial<QueueNode>): QueueNode => ({ value, state, ...extra });

export const queueStep = (opts: {
  queue?: QueueNode[];
  queueKind?: QueueKind;
  queueCapacity?: number;
  frontIndex?: number | null;
  rearIndex?: number | null;
  dequeMode?: VizStep['dequeMode'];
  message: string;
  operation?: string;
  stats?: VizStat[];
  inputSummary?: string;
  found?: boolean;
  done?: boolean;
  grid?: (number | string)[][];
  gridStates?: CellState[][];
  highlightCells?: VizStep['highlightCells'];
  treeLevels?: QueueNode[][];
  output?: VizStep['output'];
  aux?: VizStep['aux'];
}): VizStep => ({
  queue: opts.queue ? opts.queue.map((n) => ({ ...n })) : [],
  queueKind: opts.queueKind ?? 'linear',
  queueCapacity: opts.queueCapacity,
  frontIndex: opts.frontIndex ?? null,
  rearIndex: opts.rearIndex ?? null,
  dequeMode: opts.dequeMode,
  message: opts.message,
  operation: opts.operation,
  stats: opts.stats ? [...opts.stats] : [],
  inputSummary: opts.inputSummary,
  found: opts.found,
  done: opts.done,
  grid: opts.grid?.map((r) => [...r]),
  gridStates: opts.gridStates?.map((r) => [...r]),
  highlightCells: opts.highlightCells?.map((c) => ({ ...c })),
  treeLevels: opts.treeLevels?.map((l) => l.map((n) => ({ ...n }))),
  output: opts.output,
  aux: opts.aux?.map((a) => ({ ...a, values: [...a.values] })),
});

export const parseNumArray = (input: string): number[] =>
  input.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean).map(Number).filter((n) => Number.isFinite(n)).map((n) => Math.trunc(n));

export const fmtQ = (q: (number | string | QueueNode)[]) =>
  q.length ? `[${q.map((x) => (typeof x === 'object' && x ? String((x as QueueNode).value) : String(x))).join(', ')}]` : '[]';

export const cloneGrid = (g: number[][]) => g.map((r) => [...r]);
