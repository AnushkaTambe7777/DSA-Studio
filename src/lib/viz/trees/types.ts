import type { VizStat } from '../types';

export type TreeNodeState =
  | 'neutral'
  | 'active'
  | 'visited'
  | 'candidate'
  | 'rejected'
  | 'muted'
  | 'found'
  | 'inserted'
  | 'deleted'
  | 'rotated'
  | 'target';

export type TreeEdgeState =
  | 'normal'
  | 'active'
  | 'tree'
  | 'candidate'
  | 'rejected'
  | 'path'
  | 'muted';

export type TreeLayoutMode = 'binary' | 'tidy';

export interface TreePoint {
  x: number;
  y: number;
}

export interface TreeNode {
  id: string;
  label: string;
  value?: number | string;
  meta?: string;
}

export interface TreeEdge {
  id: string;
  from: string;
  to: string;
  side?: 'left' | 'right';
}

export interface TreeData {
  rootId: string | null;
  nodes: TreeNode[];
  edges: TreeEdge[];
  layout: TreeLayoutMode;
}

export interface TreePanel {
  title: string;
  values: string[];
}

export interface TreeOptions {
  source?: string;
  destination?: string;
  target?: string;
  start?: string;
}

export interface TreeVizStep {
  tree: TreeData;
  positions: Record<string, TreePoint>;
  nodeStates: Record<string, TreeNodeState>;
  edgeStates: Record<string, TreeEdgeState>;
  nodeLabels: Record<string, string>;
  nodeGroups: Record<string, number>;
  current?: string;
  currentEdge?: string;
  visited: string[];
  queue: string[];
  stack: string[];
  order: string[];
  result?: string;
  panels: TreePanel[];
  operation: string;
  message: string;
  codeLine?: number;
  stats: VizStat[];
  done?: boolean;
  found?: boolean;
  inputSummary: string;
}

export interface TreeAlgorithmMeta {
  id: TreeAlgorithmId;
  title: string;
  summary: string;
  defaultInput: string;
  inputLabel?: string;
  inputHint?: string;
  defaultTarget?: string;
  targetLabel?: string;
  defaultSource?: string;
  defaultDestination?: string;
  requiresSource?: boolean;
  requiresDestination?: boolean;
  requiresTarget?: boolean;
  defaultLayout: TreeLayoutMode;
}

export interface TreeSnapshotInput {
  operation: string;
  message: string;
  current?: string;
  currentEdge?: string;
  nodeStates?: Record<string, TreeNodeState>;
  edgeStates?: Record<string, TreeEdgeState>;
  nodeLabels?: Record<string, string>;
  nodeGroups?: Record<string, number>;
  visited?: string[];
  queue?: string[];
  stack?: string[];
  order?: string[];
  result?: string;
  panels?: TreePanel[];
  codeLine?: number;
  stats?: VizStat[];
  done?: boolean;
  found?: boolean;
}

export type TreeAlgorithmId =
  | 'tree-intro'
  | 'tree-terminology'
  | 'tree-types'
  | 'binary-properties'
  | 'tree-representation'
  | 'binary-implementation'
  | 'inorder'
  | 'preorder-postorder'
  | 'level-order'
  | 'tree-statistics'
  | 'bst-intro'
  | 'bst-search-insert'
  | 'bst-delete'
  | 'bst-min-max'
  | 'bst-validate'
  | 'avl-basics'
  | 'avl-rotations'
  | 'avl-insert-delete'
  | 'heap-basics'
  | 'heap-operations'
  | 'trie'
  | 'lca'
  | 'diameter-max-path'
  | 'segment-tree'
  | 'fenwick-tree';
