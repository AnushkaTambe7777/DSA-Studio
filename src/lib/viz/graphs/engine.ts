import type { VizStat } from '../types';
import type {
  GraphAlgorithmMeta,
  GraphData,
  GraphDsuState,
  GraphEdgeState,
  GraphNodeState,
  GraphOptions,
  GraphPoint,
  GraphSnapshotInput,
  GraphVizStep,
} from './types';
import { buildAdjacency, graphSummary, layoutGraph } from './model';

export const INF = '∞';

export const formatDistance = (value: number | string | undefined): string =>
  value === undefined ? INF : typeof value === 'number' ? (Number.isFinite(value) ? String(value) : INF) : value;

export const initialDsu = (graph: GraphData): GraphDsuState => {
  const parent: Record<string, string> = {};
  const rank: Record<string, number> = {};
  const size: Record<string, number> = {};
  graph.nodes.forEach((node) => {
    parent[node.id] = node.id;
    rank[node.id] = 0;
    size[node.id] = 1;
  });
  return { parent, rank, size };
};

const cloneDsu = (dsu?: GraphDsuState): GraphDsuState | undefined =>
  dsu
    ? {
        parent: { ...dsu.parent },
        rank: { ...dsu.rank },
        size: { ...dsu.size },
      }
    : undefined;

export class GraphRecorder {
  readonly graph: GraphData;
  readonly positions: Record<string, GraphPoint>;
  readonly summary: string;
  readonly steps: GraphVizStep[] = [];

  nodeStates: Record<string, GraphNodeState> = {};
  edgeStates: Record<string, GraphEdgeState> = {};
  nodeGroups: Record<string, number> = {};
  nodeLabels: Record<string, string> = {};
  visited: string[] = [];
  stack: string[] = [];
  queue: string[] = [];
  order: string[] = [];
  distances: Record<string, number | string> = {};
  parents: Record<string, string | null> = {};
  indegree: Record<string, number> = {};
  low: Record<string, number> = {};
  discovery: Record<string, number> = {};
  finish: Record<string, number> = {};
  dsu?: GraphDsuState;
  matrix?: (number | string)[][];
  matrixHeaders?: string[];
  mstWeight?: number;
  components: string[][] = [];
  result?: string;
  current?: string;
  currentEdge?: string;
  done = false;
  found?: boolean;

  constructor(graph: GraphData, meta: GraphAlgorithmMeta, options: GraphOptions = {}) {
    this.graph = graph;
    this.positions = layoutGraph(graph, meta.layout);
    this.summary = graphSummary(graph);
    graph.nodes.forEach((node) => {
      this.nodeStates[node.id] = 'neutral';
      this.nodeGroups[node.id] = 0;
      this.parents[node.id] = null;
      this.distances[node.id] = INF;
      this.indegree[node.id] = 0;
      this.low[node.id] = 0;
      this.discovery[node.id] = 0;
      this.finish[node.id] = 0;
    });
    graph.edges.forEach((edge) => {
      this.edgeStates[edge.id] = 'normal';
    });
    if (options.source && this.nodeStates[options.source]) this.nodeStates[options.source] = 'source';
    if (options.destination && this.nodeStates[options.destination]) this.nodeStates[options.destination] = 'destination';
  }

  resetVisuals(): void {
    this.graph.nodes.forEach((node) => {
      this.nodeStates[node.id] = 'neutral';
    });
    this.graph.edges.forEach((edge) => {
      this.edgeStates[edge.id] = 'normal';
    });
    this.current = undefined;
    this.currentEdge = undefined;
  }

  setNode(id: string, state: GraphNodeState): void {
    if (this.nodeStates[id] !== undefined) this.nodeStates[id] = state;
  }

  setEdge(id: string, state: GraphEdgeState): void {
    if (this.edgeStates[id] !== undefined) this.edgeStates[id] = state;
  }

  markComponent(ids: string[], group: number): void {
    ids.forEach((id) => {
      this.nodeGroups[id] = group;
      this.nodeStates[id] = 'visited';
    });
  }

  stats(extra: VizStat[] = []): VizStat[] {
    return extra;
  }

  push(input: GraphSnapshotInput): void {
    this.current = input.current;
    this.currentEdge = input.currentEdge;
    this.done = input.done ?? false;
    this.found = input.found;
    if (input.result !== undefined) this.result = input.result;
    if (input.mstWeight !== undefined) this.mstWeight = input.mstWeight;
    this.steps.push({
      graph: {
        nodes: this.graph.nodes.map((node) => ({ ...node })),
        edges: this.graph.edges.map((edge) => ({ ...edge })),
        directed: this.graph.directed,
        weighted: this.graph.weighted,
      },
      positions: Object.fromEntries(Object.entries(this.positions).map(([id, point]) => [id, { ...point }])),
      nodeStates: { ...this.nodeStates },
      edgeStates: { ...this.edgeStates },
      nodeGroups: { ...this.nodeGroups },
      nodeLabels: { ...this.nodeLabels },
      current: input.current,
      currentEdge: input.currentEdge,
      visited: [...(input.visited ?? this.visited)],
      stack: [...(input.stack ?? this.stack)],
      queue: [...(input.queue ?? this.queue)],
      order: [...(input.order ?? this.order)],
      distances: { ...(input.distances ?? this.distances) },
      parents: { ...(input.parents ?? this.parents) },
      indegree: { ...(input.indegree ?? this.indegree) },
      low: { ...(input.low ?? this.low) },
      discovery: { ...(input.discovery ?? this.discovery) },
      finish: { ...(input.finish ?? this.finish) },
      dsu: cloneDsu(input.dsu ?? this.dsu),
      matrix: input.matrix ? input.matrix.map((row) => [...row]) : this.matrix?.map((row) => [...row]),
      matrixHeaders: input.matrixHeaders ? [...input.matrixHeaders] : this.matrixHeaders ? [...this.matrixHeaders] : undefined,
      mstWeight: input.mstWeight ?? this.mstWeight,
      components: (input.components ?? this.components).map((component) => [...component]),
      result: input.result ?? this.result,
      operation: input.operation,
      message: input.message,
      codeLine: input.codeLine,
      stats: input.stats ? [...input.stats] : [],
      done: input.done,
      found: input.found,
      inputSummary: this.summary,
    });
  }
}

export const adjacency = (graph: GraphData) => buildAdjacency(graph);

export const sortedNeighbors = (graph: GraphData, node: string): { to: string; weight: number; edgeId: string }[] => {
  const neighbors = buildAdjacency(graph).get(node) ?? [];
  return [...neighbors].sort((a, b) => a.to.localeCompare(b.to));
};

export const edgeBetween = (graph: GraphData, from: string, to: string): string | undefined =>
  graph.edges.find((edge) => edge.from === from && edge.to === to)?.id ??
  (!graph.directed ? graph.edges.find((edge) => edge.from === to && edge.to === from)?.id : undefined);

export const stepStats = (items: (VizStat | false | null | undefined)[]): VizStat[] =>
  items.filter((item): item is VizStat => Boolean(item));
