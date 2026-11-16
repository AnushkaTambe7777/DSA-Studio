import type { VizStat } from '../types';
import type {
  TreeAlgorithmMeta,
  TreeData,
  TreeEdgeState,
  TreeNode,
  TreeNodeState,
  TreeOptions,
  TreeSnapshotInput,
  TreeVizStep,
} from './types';
import { cloneTree, childrenByParent, edgeBetween, layoutTree, nodeById, treeSummary } from './model';

export class TreeRecorder {
  tree: TreeData;
  readonly steps: TreeVizStep[] = [];
  readonly summary: string;

  nodeStates: Record<string, TreeNodeState> = {};
  edgeStates: Record<string, TreeEdgeState> = {};
  nodeLabels: Record<string, string> = {};
  nodeGroups: Record<string, number> = {};
  visited: string[] = [];
  queue: string[] = [];
  stack: string[] = [];
  order: string[] = [];
  result?: string;
  current?: string;
  currentEdge?: string;
  done = false;
  found?: boolean;
  private counter = 0;

  constructor(tree: TreeData, _meta: TreeAlgorithmMeta, options: TreeOptions = {}) {
    this.tree = cloneTree(tree);
    this.summary = treeSummary(tree);
    this.resetVisuals();
    if (options.source && nodeById(this.tree, options.source)) this.nodeStates[options.source] = 'active';
    if (options.destination && nodeById(this.tree, options.destination)) this.nodeStates[options.destination] = 'target';
    this.counter = this.tree.nodes.length + 1;
  }

  resetVisuals(): void {
    this.nodeStates = {};
    this.edgeStates = {};
    this.nodeGroups = {};
    this.tree.nodes.forEach((node) => {
      this.nodeStates[node.id] = 'neutral';
      this.nodeGroups[node.id] = 0;
    });
    this.tree.edges.forEach((edge) => {
      this.edgeStates[edge.id] = 'normal';
    });
    this.current = undefined;
    this.currentEdge = undefined;
  }

  loadTree(tree: TreeData): void {
    this.tree = cloneTree(tree);
    this.resetVisuals();
    this.counter = Math.max(this.counter, this.tree.nodes.length + 1);
  }

  node(id: string): TreeNode | undefined {
    return nodeById(this.tree, id);
  }

  children(id: string): TreeNode[] {
    return childrenByParent(this.tree).get(id) ?? [];
  }

  parent(id: string): TreeNode | undefined {
    const edge = this.tree.edges.find((item) => item.to === id);
    return edge ? this.node(edge.from) : undefined;
  }

  setNode(id: string, state: TreeNodeState): void {
    if (nodeById(this.tree, id)) this.nodeStates[id] = state;
  }

  setEdge(id: string, state: TreeEdgeState): void {
    if (this.tree.edges.some((edge) => edge.id === id)) this.edgeStates[id] = state;
  }

  setEdgeBetween(from: string, to: string, state: TreeEdgeState): void {
    const edge = edgeBetween(this.tree, from, to);
    if (edge) this.setEdge(edge.id, state);
  }

  label(id: string, text: string): void {
    if (nodeById(this.tree, id)) this.nodeLabels[id] = text;
  }

  clearLabels(): void {
    this.nodeLabels = {};
  }

  addNode(label: string, value?: number | string, meta?: string): TreeNode {
    const id = `v${this.counter++}`;
    const node: TreeNode = { id, label, value: value ?? label, meta };
    this.tree.nodes.push(node);
    this.nodeStates[id] = 'inserted';
    this.nodeGroups[id] = 0;
    return node;
  }

  attach(parentId: string, childId: string, side?: 'left' | 'right'): string {
    const edgeId = `e-${parentId}-${side ?? 'child'}-${childId}`;
    this.tree.edges.push({ id: edgeId, from: parentId, to: childId, side });
    this.edgeStates[edgeId] = 'candidate';
    return edgeId;
  }

  detach(childId: string): void {
    this.tree.edges = this.tree.edges.filter((edge) => edge.to !== childId);
  }

  removeSubtree(id: string): void {
    if (this.tree.rootId === id) {
      this.tree.rootId = null;
      this.tree.nodes = [];
      this.tree.edges = [];
      return;
    }
    this.detach(id);
    const children = childrenByParent(this.tree);
    const remove = new Set<string>();
    const walk = (nodeId: string): void => {
      remove.add(nodeId);
      (children.get(nodeId) ?? []).forEach((child) => walk(child.id));
    };
    walk(id);
    this.tree.nodes = this.tree.nodes.filter((node) => !remove.has(node.id));
    this.tree.edges = this.tree.edges.filter((edge) => !remove.has(edge.from) && !remove.has(edge.to));
    remove.forEach((nodeId) => {
      delete this.nodeStates[nodeId];
      delete this.nodeLabels[nodeId];
      delete this.nodeGroups[nodeId];
    });
  }

  stats(extra: VizStat[] = []): VizStat[] {
    return extra;
  }

  push(input: TreeSnapshotInput): void {
    this.current = input.current;
    this.currentEdge = input.currentEdge;
    this.done = input.done ?? false;
    this.found = input.found;
    if (input.result !== undefined) this.result = input.result;
    this.steps.push({
      tree: cloneTree(this.tree),
      positions: layoutTree(this.tree),
      nodeStates: { ...this.nodeStates },
      edgeStates: { ...this.edgeStates },
      nodeLabels: { ...this.nodeLabels },
      nodeGroups: { ...this.nodeGroups },
      current: input.current,
      currentEdge: input.currentEdge,
      visited: [...(input.visited ?? this.visited)],
      queue: [...(input.queue ?? this.queue)],
      stack: [...(input.stack ?? this.stack)],
      order: [...(input.order ?? this.order)],
      result: input.result ?? this.result,
      panels: (input.panels ?? []).map((panel) => ({ ...panel, values: [...panel.values] })),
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

export const stepStats = (items: (VizStat | false | null | undefined)[]): VizStat[] =>
  items.filter((item): item is VizStat => Boolean(item));

export const edgeIdBetween = edgeBetween;
