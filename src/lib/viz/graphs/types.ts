import type { VizStat } from '../types';

export type GraphNodeState =
  | 'neutral'
  | 'active'
  | 'visited'
  | 'candidate'
  | 'rejected'
  | 'muted'
  | 'source'
  | 'destination';

export type GraphEdgeState =
  | 'normal'
  | 'active'
  | 'tree'
  | 'candidate'
  | 'rejected'
  | 'path'
  | 'muted';

export type GraphLayoutMode = 'force' | 'circular' | 'hierarchical' | 'grid';

export interface GraphPoint {
  x: number;
  y: number;
}

export interface GraphNode {
  id: string;
  label?: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  weight?: number;
  directed?: boolean;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  directed: boolean;
  weighted: boolean;
}

export interface GraphOptions {
  source?: string;
  destination?: string;
  start?: string;
}

export interface GraphDsuState {
  parent: Record<string, string>;
  rank: Record<string, number>;
  size: Record<string, number>;
}

export interface GraphVizStep {
  graph: GraphData;
  positions: Record<string, GraphPoint>;
  nodeStates: Record<string, GraphNodeState>;
  edgeStates: Record<string, GraphEdgeState>;
  nodeGroups: Record<string, number>;
  nodeLabels: Record<string, string>;
  current?: string;
  currentEdge?: string;
  visited: string[];
  stack: string[];
  queue: string[];
  order: string[];
  distances: Record<string, number | string>;
  parents: Record<string, string | null>;
  indegree: Record<string, number>;
  low: Record<string, number>;
  discovery: Record<string, number>;
  finish: Record<string, number>;
  dsu?: GraphDsuState;
  matrix?: (number | string)[][];
  matrixHeaders?: string[];
  mstWeight?: number;
  components: string[][];
  result?: string;
  operation: string;
  message: string;
  codeLine?: number;
  stats: VizStat[];
  done?: boolean;
  found?: boolean;
  inputSummary: string;
}

export interface GraphBuildResult {
  steps: GraphVizStep[];
  graph: GraphData;
  positions: Record<string, GraphPoint>;
  summary: string;
  layout: GraphLayoutMode;
}

export type GraphAlgorithmId =
  | 'intro'
  | 'terminology'
  | 'types'
  | 'representation'
  | 'properties'
  | 'bfs'
  | 'dfs-recursive'
  | 'dfs-iterative'
  | 'connected-components'
  | 'cycle-undirected'
  | 'directed-cycles'
  | 'topological-kahn'
  | 'topological-dfs'
  | 'bipartite'
  | 'dsu'
  | 'shortest-unweighted'
  | 'dijkstra'
  | 'bellman-ford'
  | 'floyd-warshall'
  | 'dag-shortest'
  | 'mst-fundamentals'
  | 'kruskal'
  | 'prim'
  | 'bridges-articulation'
  | 'kosaraju';

export interface GraphAlgorithmMeta {
  id: GraphAlgorithmId;
  title: string;
  summary: string;
  defaultInput: string;
  defaultSource?: string;
  defaultDestination?: string;
  directed: boolean;
  weighted: boolean;
  layout: GraphLayoutMode;
  sourceLabel?: string;
  destinationLabel?: string;
  requiresSource?: boolean;
  requiresDestination?: boolean;
  allowNegative?: boolean;
  parameterNote?: string;
}

export interface GraphSnapshotInput {
  operation: string;
  message: string;
  current?: string;
  currentEdge?: string;
  nodeStates?: Record<string, GraphNodeState>;
  edgeStates?: Record<string, GraphEdgeState>;
  nodeGroups?: Record<string, number>;
  nodeLabels?: Record<string, string>;
  visited?: string[];
  stack?: string[];
  queue?: string[];
  order?: string[];
  distances?: Record<string, number | string>;
  parents?: Record<string, string | null>;
  indegree?: Record<string, number>;
  low?: Record<string, number>;
  discovery?: Record<string, number>;
  finish?: Record<string, number>;
  dsu?: GraphDsuState;
  matrix?: (number | string)[][];
  matrixHeaders?: string[];
  mstWeight?: number;
  components?: string[][];
  result?: string;
  codeLine?: number;
  stats?: VizStat[];
  done?: boolean;
  found?: boolean;
}
