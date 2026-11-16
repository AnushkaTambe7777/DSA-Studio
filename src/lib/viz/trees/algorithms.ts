import type {
  TreeAlgorithmId,
  TreeAlgorithmMeta,
  TreeData,
  TreeNode,
  TreeOptions,
  TreeVizStep,
} from './types';
import { TreeRecorder } from './engine';
import {
  buildTreeFromValues,
  emptyTree,
  layoutTree,
  nodeById,
  parseTreeInput,
  treeSummary,
} from './model';

const numeric = (label: string): number => {
  const value = Number(label);
  return Number.isFinite(value) ? value : 0;
};

const tokensOf = (input: string): string[] =>
  input
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .filter((token) => token.toLowerCase() !== 'null');

const findByLabel = (rec: TreeRecorder, label?: string): TreeNode | undefined => {
  if (!label) return undefined;
  return rec.tree.nodes.find((node) => node.label === label) ?? nodeById(rec.tree, label);
};

const buildBst = (input: string): TreeData => {
  const values = tokensOf(input);
  const tree = emptyTree('binary');
  const insert = (label: string): void => {
    if (tree.nodes.some((node) => node.label === label)) return;
    const node: TreeNode = { id: `b${tree.nodes.length}`, label, value: numeric(label) };
    tree.nodes.push(node);
    if (!tree.rootId) {
      tree.rootId = node.id;
      return;
    }
    let cursor = tree.rootId;
    while (cursor) {
      const parent = nodeById(tree, cursor);
      if (!parent) break;
      const left = parent.value !== undefined && numeric(String(node.value)) < numeric(String(parent.value));
      const side: 'left' | 'right' = left ? 'left' : 'right';
      const existing = tree.edges.find((edge) => edge.from === parent.id && edge.side === side);
      if (!existing) {
        tree.edges.push({ id: `e-${parent.id}-${side}-${node.id}`, from: parent.id, to: node.id, side });
        return;
      }
      cursor = existing.to;
    }
  };
  values.forEach(insert);
  return tree;
};

const bstInsert = (
  rec: TreeRecorder,
  label: string,
): { node: TreeNode; parent?: TreeNode; side?: 'left' | 'right' } => {
  const existing = findByLabel(rec, label);
  if (existing) return { node: existing, parent: rec.parent(existing.id) };
  const node = rec.addNode(label, numeric(label));
  if (!rec.tree.rootId) {
    rec.tree.rootId = node.id;
    return { node };
  }
  let parent = rec.node(rec.tree.rootId);
  let side: 'left' | 'right' = 'left';
  while (parent) {
    side = numeric(label) < numeric(String(parent.value)) ? 'left' : 'right';
    const nextEdge = rec.tree.edges.find((edge) => edge.from === parent!.id && edge.side === side);
    if (!nextEdge) break;
    parent = rec.node(nextEdge.to);
  }
  if (parent) rec.attach(parent.id, node.id, side);
  return { node, parent, side };
};

const inorderIds = (rec: TreeRecorder): string[] => {
  const result: string[] = [];
  const walk = (id: string): void => {
    const children = rec.children(id);
    if (children[0]) walk(children[0].id);
    result.push(id);
    if (children[1]) walk(children[1].id);
    children.slice(2).forEach((child) => walk(child.id));
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  return result;
};

const postorderIds = (rec: TreeRecorder): string[] => {
  const result: string[] = [];
  const walk = (id: string): void => {
    rec.children(id).forEach((child) => walk(child.id));
    result.push(id);
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  return result;
};

const searchPath = (rec: TreeRecorder, target: string): string[] => {
  const path: string[] = [];
  let cursor = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
  while (cursor) {
    path.push(cursor.id);
    const targetValue = numeric(target);
    const currentValue = numeric(String(cursor.value));
    if (currentValue === targetValue) break;
    const side: 'left' | 'right' = targetValue < currentValue ? 'left' : 'right';
    const edge = rec.tree.edges.find((item) => item.from === cursor!.id && item.side === side);
    cursor = edge ? rec.node(edge.to) : undefined;
  }
  return path;
};

const heightMap = (rec: TreeRecorder): Map<string, number> => {
  const result = new Map<string, number>();
  const walk = (id: string): number => {
    const children = rec.children(id);
    const height = children.length === 0 ? 0 : 1 + Math.max(...children.map((child) => walk(child.id)));
    result.set(id, height);
    return height;
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  return result;
};

const balanceMap = (rec: TreeRecorder): Map<string, number> => {
  const heights = heightMap(rec);
  const result = new Map<string, number>();
  const walk = (id: string): void => {
    const children = rec.children(id);
    const left = children[0] ? heights.get(children[0].id) ?? 0 : -1;
    const right = children[1] ? heights.get(children[1].id) ?? 0 : -1;
    result.set(id, left - right);
    children.forEach((child) => walk(child.id));
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  return result;
};

const rotationDemo = (rec: TreeRecorder, input: string, label: string, operations: (() => void)[]): void => {
  rec.loadTree(parseTreeInput(input));
  rec.clearLabels();
  rec.push({
    operation: `${label} setup`,
    message: `Load the tree that triggers the ${label} case. The first unbalanced node is highlighted once rotations begin.`,
    stats: [{ label: 'Case', value: label }],
  });
  operations.forEach((operation) => operation());
};

const rotateRight = (rec: TreeRecorder, nodeId: string): void => {
  const y = rec.node(nodeId);
  if (!y) return;
  const leftEdge = rec.tree.edges.find((edge) => edge.from === y.id && (edge.side ?? 'left') === 'left');
  const x = leftEdge ? rec.node(leftEdge.to) : rec.children(y.id)[0];
  if (!x) return;
  const incoming = rec.tree.edges.find((edge) => edge.to === y.id);
  const parentId = incoming?.from;
  const ySide = incoming?.side;
  const t2Edge = rec.tree.edges.find((edge) => edge.from === x.id && edge.side === 'right');
  const t2Id = t2Edge?.to;
  rec.setNode(y.id, 'rotated');
  rec.setNode(x.id, 'active');
  rec.push({
    operation: 'Right rotation',
    message: `${y.label} is left-heavy. Promote its left child ${x.label}; ${y.label} becomes the right child and the middle subtree is reattached.`,
    current: x.id,
    stats: [{ label: 'Pivot', value: y.label }, { label: 'Promoted', value: x.label }],
  });
  rec.detach(y.id);
  rec.detach(x.id);
  if (t2Id) rec.detach(t2Id);
  if (parentId) rec.attach(parentId, x.id, ySide);
  else rec.tree.rootId = x.id;
  rec.attach(x.id, y.id, 'right');
  if (t2Id) rec.attach(y.id, t2Id, 'left');
  rec.setNode(x.id, 'visited');
  rec.setNode(y.id, 'visited');
  rec.push({
    operation: 'Rotation complete',
    message: `${x.label} now roots this subtree. In-order order is unchanged, so the BST invariant is preserved.`,
    current: x.id,
  });
};

const rotateLeft = (rec: TreeRecorder, nodeId: string): void => {
  const x = rec.node(nodeId);
  if (!x) return;
  const rightEdge = rec.tree.edges.find((edge) => edge.from === x.id && edge.side === 'right');
  const y = rightEdge ? rec.node(rightEdge.to) : rec.children(x.id)[1];
  if (!y) return;
  const incoming = rec.tree.edges.find((edge) => edge.to === x.id);
  const parentId = incoming?.from;
  const xSide = incoming?.side;
  const t2Edge = rec.tree.edges.find((edge) => edge.from === y.id && edge.side === 'left');
  const t2Id = t2Edge?.to;
  rec.setNode(x.id, 'rotated');
  rec.setNode(y.id, 'active');
  rec.push({
    operation: 'Left rotation',
    message: `${x.label} is right-heavy. Promote its right child ${y.label}; ${x.label} becomes the left child and the middle subtree is reattached.`,
    current: y.id,
    stats: [{ label: 'Pivot', value: x.label }, { label: 'Promoted', value: y.label }],
  });
  rec.detach(x.id);
  rec.detach(y.id);
  if (t2Id) rec.detach(t2Id);
  if (parentId) rec.attach(parentId, y.id, xSide);
  else rec.tree.rootId = y.id;
  rec.attach(y.id, x.id, 'left');
  if (t2Id) rec.attach(x.id, t2Id, 'right');
  rec.setNode(y.id, 'visited');
  rec.setNode(x.id, 'visited');
  rec.push({
    operation: 'Rotation complete',
    message: `${y.label} now roots this subtree. The height difference is reduced while preserving sorted order.`,
    current: y.id,
  });
};

const rebalanceAvl = (rec: TreeRecorder, reason: string): number => {
  let rotations = 0;
  const limit = Math.max(2, rec.tree.nodes.length * 2);
  for (let guard = 0; guard < limit; guard++) {
    const balances = balanceMap(rec);
    const bad = rec.tree.nodes
      .map((node) => ({ node, balance: balances.get(node.id) ?? 0 }))
      .find((item) => Math.abs(item.balance) > 1);
    if (!bad) break;
    rec.setNode(bad.node.id, 'rejected');
    rec.push({
      operation: 'Unbalanced ancestor',
      message: `${bad.node.label} has balance factor ${bad.balance}. ${reason}`,
      current: bad.node.id,
      stats: [{ label: 'Balance', value: bad.balance }],
    });
    if (bad.balance > 1) {
      const left = rec.children(bad.node.id)[0];
      const leftBalance = left ? balanceMap(rec).get(left.id) ?? 0 : 0;
      if (left && leftBalance < 0) rotateLeft(rec, left.id);
      rotateRight(rec, bad.node.id);
    } else {
      const right = rec.children(bad.node.id)[1];
      const rightBalance = right ? balanceMap(rec).get(right.id) ?? 0 : 0;
      if (right && rightBalance > 0) rotateRight(rec, right.id);
      rotateLeft(rec, bad.node.id);
    }
    rotations++;
  }
  return rotations;
};

const removeSingleNode = (rec: TreeRecorder, id: string): void => {
  const node = rec.node(id);
  if (!node) return;
  const children = rec.children(id);
  const child = children[0];
  const incoming = rec.tree.edges.find((edge) => edge.to === id);
  const parentId = incoming?.from;
  const side = incoming?.side;
  if (child) {
    rec.detach(child.id);
  }
  rec.tree.nodes = rec.tree.nodes.filter((item) => item.id !== id);
  rec.tree.edges = rec.tree.edges.filter((edge) => edge.from !== id && edge.to !== id);
  if (parentId) {
    if (child) rec.attach(parentId, child.id, side);
  } else {
    rec.tree.rootId = child?.id ?? null;
  }
  delete rec.nodeStates[id];
  delete rec.nodeLabels[id];
  delete rec.nodeGroups[id];
};

const removeBstNode = (rec: TreeRecorder, id: string): void => {
  const node = rec.node(id);
  if (!node) return;
  const children = rec.children(id);
  if (children.length === 0) {
    rec.setNode(id, 'deleted');
    rec.push({
      operation: 'Remove leaf',
      message: `${node.label} has no children. Unlink it from its parent; no other node needs to move.`,
      current: id,
      done: false,
    });
    rec.removeSubtree(id);
    return;
  }
  if (children.length === 1) {
    const child = children[0];
    rec.setNode(id, 'deleted');
    rec.setNode(child.id, 'candidate');
    rec.push({
      operation: 'Replace with child',
      message: `${node.label} has one child ${child.label}. Link the parent directly to ${child.label} to preserve the BST.`,
      current: id,
    });
    removeSingleNode(rec, id);
    return;
  }
  const successor = (() => {
    let cursor = children[1];
    while (cursor) {
      const left = rec.children(cursor.id)[0];
      if (!left) return cursor;
      cursor = left;
    }
    return children[1];
  })();
  rec.setNode(id, 'deleted');
  rec.setNode(successor.id, 'candidate');
  rec.push({
    operation: 'Find successor',
    message: `${node.label} has two children. Its in-order successor is ${successor.label}, the smallest value in the right subtree.`,
    current: successor.id,
    stats: [{ label: 'Successor', value: successor.label }],
  });
  node.label = successor.label;
  node.value = successor.value;
  rec.setNode(id, 'active');
  rec.push({
    operation: 'Copy successor',
    message: `Copy ${successor.label} into the deleted position. Now remove the original successor node so no duplicate remains.`,
    current: id,
  });
  removeBstNode(rec, successor.id);
};

const deleteTarget = (rec: TreeRecorder, target: string): void => {
  const path = searchPath(rec, target);
  path.forEach((id, index) => {
    rec.setNode(id, 'active');
    rec.push({
      operation: 'Search deletion target',
      message: `Compare ${target} with ${rec.node(id)?.label}. ${index === path.length - 1 ? 'Target located.' : `Go ${numeric(target) < numeric(String(rec.node(id)?.value)) ? 'left' : 'right'}.`}`,
      current: id,
      stats: [{ label: 'Target', value: target }, { label: 'Depth', value: index }],
    });
  });
  const targetNode = path.length ? rec.node(path[path.length - 1]) : undefined;
  if (!targetNode || numeric(String(targetNode.value)) !== numeric(target)) {
    rec.push({
      operation: 'Target not found',
      message: `${target} is not present in the tree, so the structure is unchanged.`,
      done: false,
      found: false,
    });
    rec.resetVisuals();
    return;
  }
  removeBstNode(rec, targetNode.id);
  rec.resetVisuals();
  rec.push({
    operation: 'Subtree restored',
    message: `Deletion of ${target} is complete. The remaining nodes still satisfy the BST ordering property.`,
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
};

const bfsIds = (rec: TreeRecorder): string[] => {
  if (!rec.tree.rootId) return [];
  const result: string[] = [];
  const queue = [rec.tree.rootId];
  while (queue.length) {
    const id = queue.shift()!;
    result.push(id);
    rec.children(id).forEach((child) => queue.push(child.id));
  }
  return result;
};

const heapSwap = (rec: TreeRecorder, first: string, second: string): void => {
  const a = rec.node(first);
  const b = rec.node(second);
  if (!a || !b) return;
  [a.label, b.label] = [b.label, a.label];
  [a.value, b.value] = [b.value, a.value];
  rec.setNode(a.id, 'candidate');
  rec.setNode(b.id, 'candidate');
};

const bubbleUp = (rec: TreeRecorder): void => {
  let current = rec.tree.nodes[rec.tree.nodes.length - 1];
  while (current) {
    const parent = rec.parent(current.id);
    if (!parent) break;
    rec.setNode(current.id, 'active');
    rec.setNode(parent.id, 'candidate');
    rec.push({
      operation: 'Restore heap order',
      message: `Compare inserted value ${current.label} with parent ${parent.label}. ${numeric(current.label) > numeric(parent.label) ? 'The child is larger, so swap.' : 'The parent is at least as large, so stop.'}`,
      current: current.id,
      stats: [{ label: 'Child', value: current.label }, { label: 'Parent', value: parent.label }],
    });
    if (numeric(current.label) <= numeric(parent.label)) break;
    heapSwap(rec, current.id, parent.id);
    rec.push({
      operation: 'Swap upward',
      message: `Swap ${parent.label} and ${current.label}. Continue checking the new parent.`,
      current: parent.id,
    });
    current = parent;
  }
};

const sinkDown = (rec: TreeRecorder): void => {
  let current = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
  while (current) {
    const children = rec.children(current.id);
    if (!children.length) break;
    const largest = children.reduce((best, child) =>
      numeric(child.label) > numeric(best.label) ? child : best,
    );
    rec.setNode(current.id, 'active');
    rec.setNode(largest.id, 'candidate');
    rec.push({
      operation: 'Sift down',
      message: `Compare root ${current.label} with its largest child ${largest.label}. ${numeric(current.label) < numeric(largest.label) ? 'Heap order is violated, so swap.' : 'Heap order is valid, so stop.'}`,
      current: current.id,
      stats: [{ label: 'Node', value: current.label }, { label: 'Largest child', value: largest.label }],
    });
    if (numeric(current.label) >= numeric(largest.label)) break;
    heapSwap(rec, current.id, largest.id);
    rec.push({
      operation: 'Swap downward',
      message: `Swap ${largest.label} into the current position and continue from the child.`,
      current: largest.id,
    });
    current = largest;
  }
};

const insertHeap = (rec: TreeRecorder, value: string): void => {
  const node = rec.addNode(value, numeric(value));
  if (!rec.tree.rootId) {
    rec.tree.rootId = node.id;
  } else {
    const order = bfsIds(rec).filter((id) => id !== node.id);
    const parentId = order.find((id) => rec.children(id).length < 2) ?? order[order.length - 1];
    const side = rec.children(parentId).length === 0 ? 'left' : 'right';
    rec.attach(parentId, node.id, side);
    const parent = rec.node(parentId);
    rec.setNode(parentId, 'candidate');
    rec.push({
      operation: 'Insert at next slot',
      message: `Place ${value} as the ${side} child of ${parent?.label ?? parentId}, keeping the tree complete.`,
      current: node.id,
      panels: [{ title: 'Heap array', values: bfsIds(rec).map((id) => rec.node(id)?.label ?? '') }],
    });
  }
  bubbleUp(rec);
};

const extractMax = (rec: TreeRecorder, output: string[]): void => {
  if (!rec.tree.rootId) return;
  const root = rec.node(rec.tree.rootId)!;
  const order = bfsIds(rec);
  const lastId = order[order.length - 1];
  const last = rec.node(lastId)!;
  const max = root.label;
  rec.setNode(root.id, 'candidate');
  rec.push({
    operation: 'Extract maximum',
    message: `The root ${max} is the maximum. Swap it with the last node ${last.label}, then remove that leaf.`,
    current: root.id,
    panels: [{ title: 'Sorted output', values: [...output, max] }],
  });
  if (lastId !== root.id) heapSwap(rec, root.id, lastId);
  rec.setNode(lastId, 'deleted');
  rec.push({
    operation: 'Remove last leaf',
    message: `Remove the last leaf. The array portion of the heap shrinks by one.`,
    current: lastId,
    panels: [{ title: 'Sorted output', values: [...output, max] }],
  });
  rec.removeSubtree(lastId);
  output.push(max);
  if (rec.tree.rootId) sinkDown(rec);
  rec.push({
    operation: 'Heap restored',
    message: `Heap order is restored after extracting ${max}. The next maximum is now at the root.`,
    panels: [{ title: 'Sorted output', values: [...output] }],
  });
};

const createTrieTree = (words: string[]): TreeData => {
  const tree = emptyTree('tidy');
  const root: TreeNode = { id: 'trie-root', label: '*', value: 'root', meta: 'root' };
  tree.rootId = root.id;
  tree.nodes.push(root);
  words.forEach((word) => {
    let cursor = root;
    Array.from(word).forEach((char) => {
      const existing = tree.edges
        .filter((edge) => edge.from === cursor.id)
        .map((edge) => nodeById(tree, edge.to))
        .find((node) => node?.label === char);
      if (existing) {
        cursor = existing;
        return;
      }
      const node: TreeNode = { id: `t${tree.nodes.length}`, label: char, value: char, meta: '' };
      tree.nodes.push(node);
      tree.edges.push({ id: `e-${cursor.id}-${node.id}`, from: cursor.id, to: node.id });
      cursor = node;
    });
    cursor.meta = 'end';
  });
  return tree;
};

const triePath = (rec: TreeRecorder, word: string): TreeNode[] => {
  const path: TreeNode[] = [];
  let cursor = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
  if (cursor) path.push(cursor);
  for (const char of word) {
    if (!cursor) break;
    const next = rec.children(cursor.id).find((child) => child.label === char);
    if (!next) break;
    path.push(next);
    cursor = next;
  }
  return path;
};

const buildSegmentTreeStructure = (rec: TreeRecorder, values: number[]): string => {
  const build = (
    left: number,
    right: number,
    parentId?: string,
    side?: 'left' | 'right',
  ): { id: string; sum: number } => {
    const sum = values.slice(left, right + 1).reduce((total, value) => total + value, 0);
    const node = rec.addNode(String(sum), sum, `[${left},${right}]`);
    node.meta = `[${left},${right}]`;
    if (!rec.tree.rootId) rec.tree.rootId = node.id;
    if (parentId) rec.attach(parentId, node.id, side);
    rec.setNode(node.id, 'active');
    rec.label(node.id, `[${left},${right}]`);
    rec.push({
      operation: left === right ? 'Create leaf' : 'Create segment',
      message: left === right
        ? `Leaf ${left} stores array value ${values[left]}.`
        : `Create segment [${left},${right}] for this range. Its value will be computed after its children.`,
      current: node.id,
      panels: [{ title: 'Array', values: values.map((value, index) => `[${index}]=${value}`) }],
      stats: [{ label: 'Range', value: `[${left},${right}]` }, { label: 'Sum', value: sum }],
    });
    if (left === right) return { id: node.id, sum };
    const mid = Math.floor((left + right) / 2);
    const leftChild = build(left, mid, node.id, 'left');
    const rightChild = build(mid + 1, right, node.id, 'right');
    node.label = String(leftChild.sum + rightChild.sum);
    node.value = leftChild.sum + rightChild.sum;
    rec.setNode(leftChild.id, 'visited');
    rec.setNode(rightChild.id, 'visited');
    rec.setNode(node.id, 'visited');
    rec.label(node.id, `[${left},${right}]`);
    rec.push({
      operation: 'Combine children',
      message: `Segment [${left},${right}] combines child sums ${leftChild.sum} + ${rightChild.sum} = ${node.value}.`,
      current: node.id,
      panels: [{ title: 'Array', values: values.map((value, index) => `[${index}]=${value}`) }],
      stats: [{ label: 'Range', value: `[${left},${right}]` }, { label: 'Sum', value: node.value }],
    });
    return { id: node.id, sum: leftChild.sum + rightChild.sum };
  };
  if (!values.length) return '';
  return build(0, values.length - 1).id;
};

const segmentQuery = (
  rec: TreeRecorder,
  id: string,
  left: number,
  right: number,
  queryLeft: number,
  queryRight: number,
  values: number[],
  result: number[],
): void => {
  const node = rec.node(id);
  if (!node) return;
  rec.setNode(id, 'active');
  if (queryRight < left || queryLeft > right) {
    rec.setNode(id, 'muted');
    rec.push({
      operation: 'Skip segment',
      message: `Segment [${left},${right}] lies completely outside query [${queryLeft},${queryRight}], so it contributes nothing.`,
      current: id,
      panels: [{ title: 'Query', values: [`[${queryLeft},${queryRight}]`] }, { title: 'Selected sums', values: result.map(String) }],
    });
    return;
  }
  if (queryLeft <= left && right <= queryRight) {
    rec.setNode(id, 'found');
    result.push(numeric(node.label));
    rec.push({
      operation: 'Take whole segment',
      message: `Segment [${left},${right}] is fully inside the query. Add its stored sum ${node.label}.`,
      current: id,
      panels: [{ title: 'Query', values: [`[${queryLeft},${queryRight}]`] }, { title: 'Selected sums', values: result.map(String) }],
      stats: [{ label: 'Running sum', value: result.reduce((total, value) => total + value, 0) }],
    });
    return;
  }
  const mid = Math.floor((left + right) / 2);
  const children = rec.children(id);
  rec.push({
    operation: 'Split segment',
    message: `Segment [${left},${right}] partially overlaps the query, so descend into both children.`,
    current: id,
    panels: [{ title: 'Query', values: [`[${queryLeft},${queryRight}]`] }, { title: 'Selected sums', values: result.map(String) }],
  });
  if (children[0]) segmentQuery(rec, children[0].id, left, mid, queryLeft, queryRight, values, result);
  if (children[1]) segmentQuery(rec, children[1].id, mid + 1, right, queryLeft, queryRight, values, result);
};

const segmentUpdate = (
  rec: TreeRecorder,
  id: string,
  left: number,
  right: number,
  index: number,
  nextValue: number,
  values: number[],
): number => {
  const node = rec.node(id);
  if (!node) return 0;
  rec.setNode(id, 'active');
  if (left === right) {
    node.label = String(nextValue);
    node.value = nextValue;
    values[index] = nextValue;
    rec.setNode(id, 'candidate');
    rec.label(id, `[${left},${right}]`);
    rec.push({
      operation: 'Update leaf',
      message: `Replace index ${index} with ${nextValue}. The leaf now stores the new value.`,
      current: id,
      panels: [{ title: 'Array', values: values.map((value, i) => `[${i}]=${value}`) }],
    });
    return nextValue;
  }
  const mid = Math.floor((left + right) / 2);
  const children = rec.children(id);
  const targetChild = index <= mid ? children[0] : children[1];
  if (targetChild) {
    segmentUpdate(rec, targetChild.id, index <= mid ? left : mid + 1, index <= mid ? mid : right, index, nextValue, values);
  }
  const total = children.reduce((sum, child) => sum + numeric(child.label), 0);
  node.label = String(total);
  node.value = total;
  rec.label(id, `[${left},${right}]`);
  rec.setNode(id, 'visited');
  rec.push({
    operation: 'Recompute ancestor',
    message: `Segment [${left},${right}] recomputes its sum from its children: ${total}.`,
    current: id,
    panels: [{ title: 'Array', values: values.map((value, i) => `[${i}]=${value}`) }],
    stats: [{ label: 'Range', value: `[${left},${right}]` }, { label: 'Sum', value: total }],
  });
  return total;
};

const lowbit = (value: number): number => value & -value;

const createFenwickTree = (rec: TreeRecorder, values: number[]): { bit: number[]; nodeIds: string[] } => {
  const n = values.length;
  rec.tree = emptyTree('tidy');
  rec.resetVisuals();
  const root = rec.addNode('0', 'BIT', 'virtual');
  root.meta = 'virtual';
  rec.tree.rootId = root.id;
  const nodeIds = Array.from({ length: n + 1 }, () => '');
  nodeIds[0] = root.id;
  for (let index = 1; index <= n; index += 1) {
    const node = rec.addNode(String(index), 0, `range ${index - lowbit(index) + 1}..${index}`);
    node.meta = `range ${index - lowbit(index) + 1}..${index}`;
    nodeIds[index] = node.id;
    rec.nodeLabels[node.id] = '0';
  }
  for (let index = 1; index <= n; index += 1) {
    const parent = index + lowbit(index);
    if (parent <= n) rec.attach(nodeIds[parent], nodeIds[index]);
    else rec.attach(root.id, nodeIds[index]);
  }
  rec.setNode(root.id, 'muted');
  rec.push({
    operation: 'Create Fenwick tree',
    message: 'Each index i stores a partial sum covering (i - lowbit(i), i]. Parent links are i + lowbit(i).',
    panels: [{ title: 'Base array', values: values.map((value, index) => `[${index + 1}]=${value}`) }],
    stats: [{ label: 'Size', value: n }],
  });
  const bit = Array.from({ length: n + 1 }, () => 0);
  for (let index = 1; index <= n; index += 1) {
    let cursor = index;
    while (cursor <= n) {
      bit[cursor] += values[index - 1];
      rec.nodeLabels[nodeIds[cursor]] = String(bit[cursor]);
      rec.setNode(nodeIds[cursor], 'candidate');
      rec.push({
        operation: 'Add value to range',
        message: `Value ${values[index - 1]} from index ${index} contributes to Fenwick node ${cursor}. New stored value: ${bit[cursor]}.`,
        current: nodeIds[cursor],
        panels: [{ title: 'Fenwick values', values: bit.slice(1).map((value, i) => `${i + 1}:${value}`) }],
      });
      cursor += lowbit(cursor);
    }
  }
  rec.resetVisuals();
  rec.setNode(root.id, 'muted');
  return { bit, nodeIds };
};

const buildIntegerMeta = (): TreeAlgorithmMeta[] => [
  {
    id: 'tree-intro',
    title: 'Introduction to Trees',
    summary: 'Roots, parents, children, leaves, subtrees, and why hierarchical data matters.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
    inputHint: 'Level-order values. Use null for a missing binary child.',
  },
  {
    id: 'tree-terminology',
    title: 'Tree Terminology and Properties',
    summary: 'Root, parent, child, sibling, leaf, depth, height, degree, and subtree.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'tree-types',
    title: 'Types of Trees',
    summary: 'General, binary, full, complete, perfect, balanced, and skewed trees.',
    defaultInput: '1, 2, 3, 4, 5, 6, 7',
    defaultLayout: 'binary',
  },
  {
    id: 'binary-properties',
    title: 'Binary Trees and Properties',
    summary: 'At most two children, level capacity, height bounds, and full binary trees.',
    defaultInput: '1, 2, 3, 4, 5, 6, 7',
    defaultLayout: 'binary',
  },
  {
    id: 'tree-representation',
    title: 'Tree Representation and Memory',
    summary: 'Node objects, pointers, and level-order array representation of binary trees.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'binary-implementation',
    title: 'Binary Tree Implementation',
    summary: 'Allocate nodes, link left/right children, and maintain a complete tree.',
    defaultInput: '8, 4, 12, 2, 6',
    defaultLayout: 'binary',
    targetLabel: 'New value',
    defaultTarget: '10',
  },
  {
    id: 'inorder',
    title: 'Inorder Traversal',
    summary: 'Left subtree, node, right subtree: the traversal that visits BST keys in order.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'preorder-postorder',
    title: 'Preorder and Postorder Traversal',
    summary: 'Root-first and children-first traversals for copying, serialization, and evaluation.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'level-order',
    title: 'Level Order Traversal',
    summary: 'Breadth-first traversal with a queue, visiting one tree level at a time.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'tree-statistics',
    title: 'Height, Depth, Size, and Leaves',
    summary: 'Compute tree height, node count, leaf count, internal nodes, and degree.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'bst-intro',
    title: 'Binary Search Tree Fundamentals',
    summary: 'The ordering invariant that makes search, insertion, and deletion efficient.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
  },
  {
    id: 'bst-search-insert',
    title: 'BST Search and Insertion',
    summary: 'Follow comparisons to a key, then attach a new leaf at the first empty slot.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
    requiresTarget: true,
    targetLabel: 'Search value',
    defaultTarget: '6',
  },
  {
    id: 'bst-delete',
    title: 'BST Deletion: Three Cases',
    summary: 'Delete a leaf, a node with one child, or a node with two children using a successor.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14, null, null, 5, 7, 9, 11',
    defaultLayout: 'binary',
    requiresTarget: true,
    targetLabel: 'Values to delete',
    defaultTarget: '9, 10, 4',
  },
  {
    id: 'bst-min-max',
    title: 'BST Min, Max, Predecessor, Successor',
    summary: 'Extremes live at the leftmost and rightmost paths; neighbors come from the search path.',
    defaultInput: '8, 4, 12, 2, 6, 10, 14',
    defaultLayout: 'binary',
    requiresTarget: true,
    targetLabel: 'Key',
    defaultTarget: '6',
  },
  {
    id: 'bst-validate',
    title: 'BST Validation and Construction',
    summary: 'Validate a binary tree with min/max bounds and reason about preorder construction.',
    defaultInput: '10, 5, 15, null, null, 6, 20',
    defaultLayout: 'binary',
  },
  {
    id: 'avl-basics',
    title: 'AVL Fundamentals and Balance Factor',
    summary: 'Height-balanced BSTs keep every balance factor in {-1, 0, 1}.',
    defaultInput: '30, 20, 40, 10, 25, 35, 50',
    defaultLayout: 'binary',
  },
  {
    id: 'avl-rotations',
    title: 'AVL Rotations: LL, RR, LR, RL',
    summary: 'Single and double rotations restore balance while preserving in-order order.',
    defaultInput: '30, 10, null, null, 20',
    defaultLayout: 'binary',
  },
  {
    id: 'avl-insert-delete',
    title: 'AVL Insertion and Deletion',
    summary: 'Insert, retrace the path, rotate the first unbalanced node, and repair deletion.',
    defaultInput: '30, 20, 40, 10, 25',
    defaultLayout: 'binary',
    targetLabel: 'Insert value',
    defaultTarget: '5',
  },
  {
    id: 'heap-basics',
    title: 'Min Heaps and Max Heaps',
    summary: 'Complete binary trees with the heap-order property and array-based storage.',
    defaultInput: '50, 30, 40, 10, 20, 35',
    defaultLayout: 'binary',
  },
  {
    id: 'heap-operations',
    title: 'Heap Operations and Heap Sort',
    summary: 'Insert with bubble-up, extract with sift-down, and repeatedly sort with a max heap.',
    defaultInput: '50, 30, 40, 10, 20, 35',
    defaultLayout: 'binary',
    targetLabel: 'Insert value',
    defaultTarget: '60',
  },
  {
    id: 'trie',
    title: 'Tries',
    summary: 'Prefix trees for words: each edge is a character and terminal nodes mark keys.',
    defaultInput: 'cat, car, dog, dove',
    defaultLayout: 'tidy',
    requiresTarget: true,
    targetLabel: 'Search word',
    defaultTarget: 'car',
    inputHint: 'Comma-separated words.',
  },
  {
    id: 'lca',
    title: 'Lowest Common Ancestor',
    summary: 'Find the deepest node that is an ancestor of both targets.',
    defaultInput: '3, 5, 1, 6, 2, 0, 8, null, null, 7, 4',
    defaultLayout: 'binary',
    requiresSource: true,
    requiresDestination: true,
    defaultSource: '7',
    defaultDestination: '4',
  },
  {
    id: 'diameter-max-path',
    title: 'Tree Diameter and Maximum Path Sum',
    summary: 'Use postorder heights and best branch sums to find the longest path.',
    defaultInput: '1, 2, 3, 4, 5, 6, 7',
    defaultLayout: 'binary',
  },
  {
    id: 'segment-tree',
    title: 'Segment Trees',
    summary: 'Range query and point update in O(log n) with a binary tree of aggregate values.',
    defaultInput: '5, 8, 3, 9, 1, 6, 4, 7',
    defaultLayout: 'binary',
    requiresTarget: true,
    targetLabel: 'Query range',
    defaultTarget: '2, 5',
    inputHint: 'Array values. Query range is written as two indexes.',
  },
  {
    id: 'fenwick-tree',
    title: 'Fenwick Trees',
    summary: 'Binary indexed trees use lowbit jumps for compact prefix sums and point updates.',
    defaultInput: '5, 8, 3, 9, 1, 6, 4, 7',
    defaultLayout: 'tidy',
    requiresTarget: true,
    targetLabel: 'Prefix index',
    defaultTarget: '7',
    inputHint: 'Array values.',
  },
];

const treeAlgorithmMeta = new Map<TreeAlgorithmId, TreeAlgorithmMeta>(
  buildIntegerMeta().map((meta) => [meta.id, meta]),
);

const buildIntro = (rec: TreeRecorder): void => {
  const root = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
  rec.push({
    operation: 'Inspect root',
    message: root ? `The root ${root.label} is the only node with no parent. Every other node is reached by a unique path from it.` : 'The tree is empty.',
    current: root?.id,
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  if (!root) return;
  root && rec.setNode(root.id, 'active');
  const children = rec.children(root.id);
  children.forEach((child) => {
    rec.setNode(child.id, 'candidate');
    rec.setEdgeBetween(root.id, child.id, 'active');
  });
  rec.push({
    operation: 'Root children',
    message: `The root has ${children.length} children: ${children.map((child) => child.label).join(', ') || 'none'}.`,
    current: root.id,
    panels: [{ title: 'Root', values: [root.label] }, { title: 'Children', values: children.map((child) => child.label) }],
  });
  const leaves = rec.tree.nodes.filter((node) => rec.children(node.id).length === 0);
  leaves.forEach((leaf) => rec.setNode(leaf.id, 'visited'));
  rec.push({
    operation: 'Leaves',
    message: `Leaves have no children. In this tree they are ${leaves.map((leaf) => leaf.label).join(', ')}.`,
    panels: [{ title: 'Leaves', values: leaves.map((leaf) => leaf.label) }],
  });
  rec.setNode(root.id, 'found');
  rec.push({
    operation: 'Hierarchy',
    message: `A tree stores hierarchy: ${rec.tree.nodes.length} nodes connected by ${rec.tree.edges.length} edges, exactly one fewer edge than nodes.`,
    result: `${rec.tree.nodes.length} nodes, ${rec.tree.edges.length} edges`,
    done: true,
    found: true,
  });
};

const buildTerminology = (rec: TreeRecorder): void => {
  if (!rec.tree.rootId) return;
  const heights = heightMap(rec);
  const depth = new Map<string, number>();
  const walk = (id: string, value: number): void => {
    depth.set(id, value);
    rec.label(id, `d${value}·h${heights.get(id) ?? 0}`);
    rec.children(id).forEach((child) => walk(child.id, value + 1));
  };
  walk(rec.tree.rootId, 0);
  const root = rec.node(rec.tree.rootId);
  rec.setNode(rec.tree.rootId, 'active');
  rec.push({
    operation: 'Root and depth',
    message: `The root ${root?.label} has depth 0. Its children have depth 1, and so on. Each node shows depth (d) and height (h).`,
    current: root?.id,
    stats: [{ label: 'Height', value: heights.get(rec.tree.rootId) ?? 0 }],
  });
  const leaves = rec.tree.nodes.filter((node) => rec.children(node.id).length === 0);
  leaves.forEach((leaf) => rec.setNode(leaf.id, 'visited'));
  rec.push({
    operation: 'Leaves',
    message: `A leaf has degree 0 and height 0. Leaves: ${leaves.map((leaf) => leaf.label).join(', ')}.`,
    panels: [{ title: 'Leaves', values: leaves.map((leaf) => leaf.label) }],
  });
  const internal = rec.tree.nodes.filter((node) => rec.children(node.id).length > 0);
  internal.forEach((node) => rec.setNode(node.id, 'candidate'));
  rec.push({
    operation: 'Internal nodes',
    message: `Internal nodes have at least one child. Degree counts immediate children: ${internal.map((node) => `${node.label}:${rec.children(node.id).length}`).join(', ')}.`,
    panels: [{ title: 'Degrees', values: internal.map((node) => `${node.label} → ${rec.children(node.id).length}`) }],
  });
  rec.resetVisuals();
  rec.setNode(rec.tree.rootId, 'found');
  rec.push({
    operation: 'Subtree view',
    message: 'Every node defines a subtree containing itself and all descendants. The root includes the whole tree; a leaf is the smallest subtree.',
    result: `height ${heights.get(rec.tree.rootId) ?? 0}, ${leaves.length} leaves`,
    done: true,
    found: true,
  });
};

const buildTypes = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'Perfect tree',
    message: 'This tree is perfect: every internal node has two children and every leaf is on the same level. It is also full and complete.',
    stats: [{ label: 'Type', value: 'perfect' }],
  });
  rec.tree.nodes.forEach((node) => rec.label(node.id, rec.children(node.id).length === 0 ? 'leaf' : '2 children'));
  rec.push({
    operation: 'Full and complete',
    message: 'Full: every node has 0 or 2 children. Complete: all levels are full except the last, which is filled left to right.',
    stats: [{ label: 'Full', value: 'yes' }, { label: 'Complete', value: 'yes' }],
  });
  const skew = parseTreeInput('1, 2, null, 3, null, 4', 'binary');
  rec.loadTree(skew);
  skew.nodes.forEach((node) => rec.label(node.id, 'skewed'));
  rec.push({
    operation: 'Skewed tree',
    message: 'A skewed tree has height close to its node count. Its operations degrade to O(n), which is why balancing matters.',
    stats: [{ label: 'Type', value: 'skewed' }, { label: 'Height', value: skew.nodes.length - 1 }],
  });
  rec.setNode(skew.rootId ?? '', 'found');
  rec.push({
    operation: 'Choose the right tree',
    message: 'Tree type determines height and performance. Balanced binary trees keep height near log n; unchecked skew can make it n.',
    result: 'perfect / full / complete / balanced / skewed',
    done: true,
    found: true,
  });
};

const buildBinaryProperties = (rec: TreeRecorder): void => {
  const levels = new Map<number, string[]>();
  const walk = (id: string, depth: number): void => {
    const node = rec.node(id);
    if (!node) return;
    rec.label(id, `L${depth}`);
    const list = levels.get(depth) ?? [];
    list.push(node.label);
    levels.set(depth, list);
    rec.children(id).forEach((child) => walk(child.id, depth + 1));
  };
  if (rec.tree.rootId) walk(rec.tree.rootId, 0);
  rec.push({
    operation: 'Levels',
    message: `A binary tree has at most 2^d nodes at depth d. Here the levels contain ${Array.from(levels.entries()).map(([depth, nodes]) => `L${depth}:${nodes.length}`).join(', ')}.`,
    panels: [{ title: 'Nodes per level', values: Array.from(levels.entries()).map(([depth, nodes]) => `L${depth}: ${nodes.length}`) }],
  });
  const height = Math.max(...Array.from(levels.keys()), 0);
  rec.push({
    operation: 'Height bound',
    message: `Height ${height} means at most 2^${height + 1} - 1 = ${2 ** (height + 1) - 1} nodes in a perfect tree of this height. This tree has ${rec.tree.nodes.length}.`,
    stats: [{ label: 'Height', value: height }, { label: 'Max nodes', value: 2 ** (height + 1) - 1 }],
  });
  const leaves = rec.tree.nodes.filter((node) => rec.children(node.id).length === 0);
  leaves.forEach((leaf) => rec.setNode(leaf.id, 'visited'));
  rec.push({
    operation: 'Leaves vs internal',
    message: `In a non-empty full binary tree, leaves = internal nodes + 1. This tree has ${leaves.length} leaves and ${rec.tree.nodes.length - leaves.length} internal nodes.`,
    panels: [{ title: 'Leaves', values: leaves.map((leaf) => leaf.label) }],
    stats: [{ label: 'Leaves', value: leaves.length }, { label: 'Internal', value: rec.tree.nodes.length - leaves.length }],
  });
  rec.setNode(rec.tree.rootId ?? '', 'found');
  rec.push({
    operation: 'Property summary',
    message: 'Binary means at most two children, not exactly two. Full, complete, and perfect are stronger structural guarantees.',
    result: `height ${height}, ${leaves.length} leaves`,
    done: true,
    found: true,
  });
};

const buildRepresentation = (rec: TreeRecorder): void => {
  const order = bfsIds(rec);
  const indexOf = new Map(order.map((id, index) => [id, index]));
  order.forEach((id) => rec.label(id, `[${indexOf.get(id)}]`));
  rec.push({
    operation: 'Level-order array',
    message: 'Store nodes in level order. Index i has children at 2i+1 and 2i+2, so no child pointers are needed when the shape is complete.',
    panels: [{ title: 'Array', values: order.map((id, index) => `[${index}]=${rec.node(id)?.label ?? ''}`) }],
  });
  order.forEach((id, index) => {
    const node = rec.node(id);
    const left = rec.children(id)[0];
    const right = rec.children(id)[1];
    rec.setNode(id, 'active');
    rec.push({
      operation: 'Inspect index',
      message: `Node ${node?.label} at index ${index}: left child index ${left ? index * 2 + 1 : '—'}, right child index ${right ? index * 2 + 2 : '—'}.`,
      current: id,
      panels: [
        { title: 'Array', values: order.map((item, itemIndex) => `[${itemIndex}]=${rec.node(item)?.label ?? ''}`) },
        { title: 'Links', values: [left ? `${node?.label}.left → ${left.label}` : `${node?.label}.left → null`, right ? `${node?.label}.right → ${right.label}` : `${node?.label}.right → null`] },
      ],
    });
    rec.setNode(id, 'visited');
  });
  rec.push({
    operation: 'Pointer representation',
    message: 'Each node object stores value, left, and right references. This uses O(n) memory and supports arbitrary shapes; the array form can waste space for sparse trees.',
    result: `${rec.tree.nodes.length} nodes`,
    done: true,
    found: true,
  });
};

const buildImplementation = (rec: TreeRecorder, target: string): void => {
  rec.push({
    operation: 'Allocate root',
    message: `Start with a node holding ${rec.node(rec.tree.rootId ?? '')?.label ?? 'the root'}. Each node stores a value plus left and right pointers.`,
    current: rec.tree.rootId ?? undefined,
  });
  const order = bfsIds(rec);
  const parentId = order.find((id) => rec.children(id).length < 2) ?? order[order.length - 1];
  const parent = rec.node(parentId);
  if (!parent) return;
  const side = rec.children(parentId).length === 0 ? 'left' : 'right';
  const node = rec.addNode(target, numeric(target));
  rec.setNode(parent.id, 'candidate');
  rec.push({
    operation: 'Allocate node',
    message: `Allocate a new node for ${target}. To keep the tree complete, attach it at the first available ${side} slot.`,
    current: node.id,
    stats: [{ label: 'Allocated', value: target }],
  });
  rec.attach(parent.id, node.id, side);
  rec.setNode(node.id, 'inserted');
  rec.setEdgeBetween(parent.id, node.id, 'tree');
  rec.push({
    operation: 'Link pointer',
    message: `Set ${parent.label}.${side} = new node. The new leaf has no children yet, so both child pointers are null.`,
    current: node.id,
    stats: [{ label: 'Parent', value: parent.label }, { label: 'Side', value: side }],
  });
  rec.setNode(node.id, 'visited');
  rec.setNode(parent.id, 'visited');
  rec.push({
    operation: 'Structural change',
    message: 'Only one pointer changed. The persistent canvas shows the new node and edge without rebuilding a separate diagram.',
    result: `${rec.tree.nodes.length} nodes`,
    done: true,
    found: true,
  });
};

const buildInorder = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'Initialize',
    message: 'Inorder visits left subtree, then the node, then right subtree. The call stack tracks where recursion must return.',
    stats: [{ label: 'Visited', value: 0 }],
  });
  const order: string[] = [];
  const walk = (id: string): void => {
    const node = rec.node(id);
    if (!node) return;
    const children = rec.children(id);
    rec.stack.push(node.label);
    rec.setNode(id, 'active');
    rec.push({
      operation: 'Enter node',
      message: `Enter ${node.label}. Before visiting it, recursively process the left child ${children[0]?.label ?? 'null'}.`,
      current: id,
      stack: rec.stack,
      order,
      stats: [{ label: 'Visited', value: order.length }, { label: 'Stack', value: rec.stack.join(' → ') }],
    });
    if (children[0]) walk(children[0].id);
    rec.stack.pop();
    rec.setNode(id, 'visited');
    order.push(node.label);
    rec.label(id, String(order.length));
    rec.push({
      operation: 'Visit node',
      message: `The left subtree is complete, so visit ${node.label}. This is position ${order.length} in the inorder sequence.`,
      current: id,
      stack: rec.stack,
      order,
      stats: [{ label: 'Visited', value: order.length }],
    });
    if (children[1]) walk(children[1].id);
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  rec.push({
    operation: 'Traversal complete',
    message: `Inorder sequence: ${order.join(' → ')}. For a BST this sequence is sorted.`,
    result: order.join(' → '),
    order,
    done: true,
    found: true,
    stats: [{ label: 'Nodes', value: order.length }],
  });
};

const buildPreorderPostorder = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'Preorder',
    message: 'Preorder visits a node before its children. It is used for copying and serialization.',
  });
  const pre: string[] = [];
  const preWalk = (id: string): void => {
    const node = rec.node(id);
    if (!node) return;
    rec.setNode(id, 'active');
    pre.push(node.label);
    rec.label(id, `pre ${pre.length}`);
    rec.push({
      operation: 'Visit preorder',
      message: `Visit ${node.label} before descending into its children.`,
      current: id,
      order: pre,
      stats: [{ label: 'Preorder', value: pre.join(' → ') }],
    });
    rec.setNode(id, 'visited');
    rec.children(id).forEach((child) => preWalk(child.id));
  };
  if (rec.tree.rootId) preWalk(rec.tree.rootId);
  rec.result = `Preorder: ${pre.join(' → ')}`;
  rec.push({
    operation: 'Preorder complete',
    message: `Preorder sequence: ${pre.join(' → ')}.`,
    result: rec.result,
    order: pre,
    panels: [{ title: 'Preorder', values: [pre.join(' → ')] }],
    stats: [{ label: 'Preorder', value: pre.join(' → ') }],
  });
  rec.resetVisuals();
  rec.order = [];
  rec.clearLabels();
  const post: string[] = [];
  rec.push({
    operation: 'Postorder',
    message: 'Postorder visits children before the node. It is used when a parent depends on completed child results.',
  });
  const postWalk = (id: string): void => {
    const node = rec.node(id);
    if (!node) return;
    rec.setNode(id, 'active');
    rec.children(id).forEach((child) => postWalk(child.id));
    rec.setNode(id, 'visited');
    post.push(node.label);
    rec.label(id, `post ${post.length}`);
    rec.push({
      operation: 'Visit postorder',
      message: `Both subtrees of ${node.label} are complete, so visit ${node.label} now.`,
      current: id,
      order: post,
      stats: [{ label: 'Postorder', value: post.join(' → ') }],
    });
  };
  if (rec.tree.rootId) postWalk(rec.tree.rootId);
  rec.push({
    operation: 'Both traversals complete',
    message: `Preorder: ${pre.join(' → ')}. Postorder: ${post.join(' → ')}. Same tree, different visitation order.`,
    result: `Preorder: ${pre.join(' → ')} | Postorder: ${post.join(' → ')}`,
    order: post,
    done: true,
    found: true,
  });
};

const buildLevelOrder = (rec: TreeRecorder): void => {
  if (!rec.tree.rootId) return;
  const queue = [rec.tree.rootId];
  const order: string[] = [];
  rec.queue = queue.map((id) => rec.node(id)?.label ?? id);
  rec.push({
    operation: 'Initialize queue',
    message: 'Put the root in a FIFO queue. Each dequeue visits one node and enqueues its children.',
    queue: rec.queue,
  });
  while (queue.length) {
    const id = queue.shift()!;
    const node = rec.node(id);
    if (!node) continue;
    rec.queue = queue.map((item) => rec.node(item)?.label ?? item);
    rec.setNode(id, 'active');
    rec.push({
      operation: 'Dequeue',
      message: `Remove ${node.label} from the front of the queue and visit it.`,
      current: id,
      queue: rec.queue,
      order,
      stats: [{ label: 'Queue size', value: queue.length }],
    });
    rec.setNode(id, 'visited');
    order.push(node.label);
    rec.label(id, String(order.length));
    rec.children(id).forEach((child) => {
      queue.push(child.id);
      rec.setNode(child.id, 'candidate');
      rec.setEdgeBetween(id, child.id, 'active');
    });
    rec.queue = queue.map((item) => rec.node(item)?.label ?? item);
    rec.push({
      operation: 'Enqueue children',
      message: `Append the children of ${node.label} to the queue. They will be processed in left-to-right order.`,
      current: id,
      queue: rec.queue,
      order,
      stats: [{ label: 'Queue size', value: queue.length }],
    });
  }
  rec.queue = [];
  rec.push({
    operation: 'Traversal complete',
    message: `Level order: ${order.join(' → ')}. Nodes at depth d are visited before nodes at depth d+1.`,
    result: order.join(' → '),
    order,
    queue: [],
    done: true,
    found: true,
  });
};

const buildStatistics = (rec: TreeRecorder): void => {
  const heights = heightMap(rec);
  const leaves = rec.tree.nodes.filter((node) => rec.children(node.id).length === 0);
  const internal = rec.tree.nodes.filter((node) => rec.children(node.id).length > 0);
  rec.push({
    operation: 'Start postorder',
    message: 'Height is computed bottom-up: a leaf has height 0, and every parent is one plus its tallest child.',
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  postorderIds(rec).forEach((id) => {
    const node = rec.node(id);
    if (!node) return;
    rec.setNode(id, 'active');
    rec.label(id, `h${heights.get(id) ?? 0}`);
    rec.push({
      operation: 'Compute height',
      message: `Node ${node.label} has height ${heights.get(id) ?? 0}. ${rec.children(id).length === 0 ? 'It is a leaf.' : `Its tallest child has height ${(heights.get(id) ?? 0) - 1}.`}`,
      current: id,
      stats: [{ label: 'Height', value: heights.get(id) ?? 0 }],
    });
    rec.setNode(id, 'visited');
  });
  const height = rec.tree.rootId ? heights.get(rec.tree.rootId) ?? 0 : 0;
  rec.push({
    operation: 'Aggregate counts',
    message: `Tree height = ${height}; nodes = ${rec.tree.nodes.length}; leaves = ${leaves.length}; internal = ${internal.length}.`,
    panels: [
      { title: 'Leaves', values: leaves.map((leaf) => leaf.label) },
      { title: 'Internal', values: internal.map((node) => node.label) },
    ],
    stats: [
      { label: 'Height', value: height },
      { label: 'Nodes', value: rec.tree.nodes.length },
      { label: 'Leaves', value: leaves.length },
    ],
  });
  rec.setNode(rec.tree.rootId ?? '', 'found');
  rec.push({
    operation: 'Summary',
    message: 'Height and depth are different: depth measures distance from the root downward; height measures the longest path from a node to a leaf.',
    result: `height ${height}, size ${rec.tree.nodes.length}, leaves ${leaves.length}`,
    done: true,
    found: true,
    stats: [
      { label: 'Height', value: height },
      { label: 'Size', value: rec.tree.nodes.length },
      { label: 'Leaves', value: leaves.length },
      { label: 'Internal', value: internal.length },
    ],
  });
};

const buildBstIntro = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'BST invariant',
    message: 'For every node, all keys in the left subtree are smaller and all keys in the right subtree are larger. Duplicate policy must be defined separately.',
    stats: [{ label: 'Range', value: 'all keys' }],
  });
  const walk = (id: string, min: number, max: number): void => {
    const node = rec.node(id);
    if (!node) return;
    const value = numeric(String(node.value));
    rec.setNode(id, 'active');
    rec.label(id, `(${min === -Infinity ? '−∞' : min}, ${max === Infinity ? '∞' : max})`);
    rec.push({
      operation: 'Check node range',
      message: `${node.label} must lie strictly between ${min === -Infinity ? '−∞' : min} and ${max === Infinity ? '∞' : max}.`,
      current: id,
      panels: [{ title: 'Allowed range', values: [`(${min === -Infinity ? '−∞' : min}, ${max === Infinity ? '∞' : max})`] }],
      stats: [{ label: 'Node', value: node.label }],
    });
    rec.setNode(id, 'visited');
    rec.children(id).forEach((child, index) => {
      if (index === 0) walk(child.id, min, value);
      else walk(child.id, value, max);
    });
  };
  if (rec.tree.rootId) walk(rec.tree.rootId, -Infinity, Infinity);
  rec.push({
    operation: 'Search advantage',
    message: `Each comparison discards one subtree. In a balanced BST this gives O(log n) search; in a skew tree it degrades to O(n).`,
    result: 'BST invariant holds',
    done: true,
    found: true,
    stats: [{ label: 'Height', value: heightMap(rec).get(rec.tree.rootId ?? '') ?? 0 }],
  });
};

const buildBstSearchInsert = (rec: TreeRecorder, target: string): void => {
  const path = searchPath(rec, target);
  path.forEach((id, index) => {
    const node = rec.node(id);
    if (!node) return;
    rec.setNode(id, 'active');
    const equal = numeric(String(node.value)) === numeric(target);
    rec.push({
      operation: equal ? 'Target found' : 'Compare',
      message: `${equal ? `${target} matches ${node.label}.` : `${target} ${numeric(target) < numeric(String(node.value)) ? '<' : '>'} ${node.label}, so move ${numeric(target) < numeric(String(node.value)) ? 'left' : 'right'}.`}`,
      current: id,
      stats: [{ label: 'Comparisons', value: index + 1 }],
    });
    if (!equal) rec.setNode(id, 'visited');
  });
  const found = path.length > 0 && rec.node(path[path.length - 1])?.label === target;
  rec.push({
    operation: found ? 'Search complete' : 'Reached null',
    message: found ? `${target} is present at depth ${path.length - 1}.` : `${target} is absent. The empty child slot is exactly where insertion belongs.`,
    found,
    result: found ? `Found ${target}` : `Not found: ${target}`,
    stats: [{ label: 'Depth', value: path.length - 1 }],
  });
  rec.resetVisuals();
  const insertValue = String(Number(target) + 9);
  const inserted = bstInsert(rec, insertValue);
  if (inserted.parent) rec.setNode(inserted.parent.id, 'candidate');
  rec.setNode(inserted.node.id, 'inserted');
  rec.setEdgeBetween(inserted.parent?.id ?? '', inserted.node.id, 'tree');
  rec.push({
    operation: 'Insert new key',
    message: `Search for insertion key ${insertValue}. Stop at the empty ${inserted.side ?? 'child'} pointer and attach the new leaf there.`,
    current: inserted.node.id,
    stats: [{ label: 'Inserted', value: insertValue }, { label: 'Depth', value: path.length }],
  });
  rec.push({
    operation: 'Insertion complete',
    message: `The new node ${insertValue} is a leaf. Existing nodes keep their positions, so the BST invariant still holds.`,
    result: `Inserted ${insertValue}`,
    done: true,
    found: true,
    panels: [{ title: 'Inorder', values: [inorderIds(rec).map((id) => rec.node(id)?.label ?? '').join(' → ')] }],
  });
};

const buildBstDelete = (rec: TreeRecorder, targetList: string): void => {
  rec.push({
    operation: 'Deletion contract',
    message: 'First find the key, then handle three cases: no child, one child, or two children. With two children, replace the key with its in-order successor.',
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  const targets = targetList
    .split(/[,\s]+/)
    .map((value) => value.trim())
    .filter(Boolean);
  targets.forEach((target) => deleteTarget(rec, target));
  rec.push({
    operation: 'Deletion complete',
    message: `Deleted ${targets.join(', ')}. The inorder sequence remains sorted and every remaining node keeps valid left/right bounds.`,
    result: `Removed ${targets.join(', ')}`,
    done: true,
    found: true,
    panels: [{ title: 'Inorder', values: [inorderIds(rec).map((id) => rec.node(id)?.label ?? '').join(' → ')] }],
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
};

const buildBstMinMax = (rec: TreeRecorder, target: string): void => {
  const leftmost = (from: string): TreeNode | undefined => {
    let cursor = rec.node(from);
    while (cursor) {
      rec.setNode(cursor.id, 'active');
      const left = rec.children(cursor.id)[0];
      if (!left) return cursor;
      cursor = left;
    }
    return undefined;
  };
  rec.push({
    operation: 'Start at root',
    message: 'The minimum is the leftmost node; the maximum is the rightmost node. Predecessor and successor are found from the search path.',
  });
  if (!rec.tree.rootId) return;
  const min = leftmost(rec.tree.rootId);
  rec.setNode(min?.id ?? '', 'found');
  rec.push({
    operation: 'Find minimum',
    message: `Follow left children until none remain. Minimum = ${min?.label}.`,
    current: min?.id,
    result: `min ${min?.label}`,
    stats: [{ label: 'Min', value: min?.label ?? '—' }],
  });
  rec.resetVisuals();
  const max = (() => {
    let cursor = rec.node(rec.tree.rootId!);
    while (cursor) {
      rec.setNode(cursor.id, 'active');
      const right = rec.children(cursor.id)[1];
      if (!right) return cursor;
      cursor = right;
    }
    return undefined;
  })();
  rec.setNode(max?.id ?? '', 'found');
  rec.push({
    operation: 'Find maximum',
    message: `Follow right children until none remain. Maximum = ${max?.label}.`,
    current: max?.id,
    result: `max ${max?.label}`,
    stats: [{ label: 'Max', value: max?.label ?? '—' }],
  });
  rec.resetVisuals();
  const path = searchPath(rec, target);
  path.forEach((id) => rec.setNode(id, 'visited'));
  const targetNode = path.length ? rec.node(path[path.length - 1]) : undefined;
  const pred = (() => {
    let candidate: TreeNode | undefined;
    let cursor = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
    while (cursor) {
      if (numeric(String(cursor.value)) < numeric(target)) {
        candidate = cursor;
        const right = rec.children(cursor.id)[1];
        cursor = right;
      } else {
        const left = rec.children(cursor.id)[0];
        cursor = left;
      }
    }
    return candidate;
  })();
  const succ = (() => {
    let candidate: TreeNode | undefined;
    let cursor = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
    while (cursor) {
      if (numeric(String(cursor.value)) > numeric(target)) {
        candidate = cursor;
        const left = rec.children(cursor.id)[0];
        cursor = left;
      } else {
        const right = rec.children(cursor.id)[1];
        cursor = right;
      }
    }
    return candidate;
  })();
  if (pred) rec.setNode(pred.id, 'candidate');
  if (succ) rec.setNode(succ.id, 'target');
  if (targetNode) rec.setNode(targetNode.id, 'active');
  rec.push({
    operation: 'Neighbors',
    message: `For ${target}: predecessor ${pred?.label ?? 'none'}, successor ${succ?.label ?? 'none'}. These are the closest keys below and above the target.`,
    current: targetNode?.id,
    result: `min ${min?.label} · max ${max?.label} · pred ${pred?.label ?? '—'} · succ ${succ?.label ?? '—'}`,
    done: true,
    found: true,
    stats: [
      { label: 'Min', value: min?.label ?? '—' },
      { label: 'Max', value: max?.label ?? '—' },
      { label: 'Pred', value: pred?.label ?? '—' },
      { label: 'Succ', value: succ?.label ?? '—' },
    ],
  });
};

const buildBstValidate = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'Bounds check',
    message: 'A local parent comparison is not enough. Propagate an allowed (min, max) interval to every subtree.',
  });
  let valid = true;
  let violation: TreeNode | undefined;
  const walk = (id: string, min: number, max: number): void => {
    const node = rec.node(id);
    if (!node) return;
    const value = numeric(String(node.value));
    rec.setNode(id, 'active');
    rec.label(id, `(${min === -Infinity ? '−∞' : min}, ${max === Infinity ? '∞' : max})`);
    const ok = value > min && value < max;
    if (!ok) {
      valid = false;
      violation = node;
      rec.setNode(id, 'rejected');
    }
    rec.push({
      operation: ok ? 'Valid range' : 'Violation',
      message: ok
        ? `${node.label} lies inside (${min === -Infinity ? '−∞' : min}, ${max === Infinity ? '∞' : max}).`
        : `${node.label} violates its allowed range (${min === -Infinity ? '−∞' : min}, ${max === Infinity ? '∞' : max}).`,
      current: id,
      found: ok,
      stats: [{ label: 'Node', value: node.label }, { label: 'Valid', value: ok ? 'yes' : 'no' }],
    });
    if (!ok) return;
    if (!valid) return;
    rec.children(id).forEach((child, index) => {
      if (index === 0) walk(child.id, min, value);
      else walk(child.id, value, max);
    });
    if (valid) rec.setNode(id, 'visited');
  };
  if (rec.tree.rootId) walk(rec.tree.rootId, -Infinity, Infinity);
  rec.push({
    operation: valid ? 'Valid BST' : 'Invalid BST',
    message: valid
      ? 'Every node stayed inside its inherited bounds, so the tree is a valid BST.'
      : `The tree is not a valid BST. First violation: node ${violation?.label}.`,
    result: valid ? 'Valid BST' : `Invalid at ${violation?.label}`,
    done: true,
    found: valid,
    stats: [{ label: 'Valid', value: valid ? 'yes' : 'no' }],
  });
};

const buildAvlBasics = (rec: TreeRecorder): void => {
  const heights = heightMap(rec);
  const balances = balanceMap(rec);
  rec.push({
    operation: 'AVL invariant',
    message: 'An AVL tree is a BST where every node has balance factor height(left) − height(right) in {-1, 0, 1}.',
  });
  postorderIds(rec).forEach((id) => {
    const node = rec.node(id);
    if (!node) return;
    const balance = balances.get(id) ?? 0;
    rec.setNode(id, 'active');
    rec.label(id, `h${heights.get(id) ?? 0} · bf${balance}`);
    rec.push({
      operation: 'Compute balance',
      message: `${node.label}: height ${heights.get(id) ?? 0}, balance factor ${balance}. ${Math.abs(balance) <= 1 ? 'This node is balanced.' : 'This node is unbalanced.'}`,
      current: id,
      stats: [{ label: 'Balance', value: balance }],
    });
    rec.setNode(id, Math.abs(balance) <= 1 ? 'visited' : 'rejected');
  });
  const bad = rec.tree.nodes.filter((node) => Math.abs(balances.get(node.id) ?? 0) > 1);
  rec.push({
    operation: bad.length ? 'Rebalance needed' : 'AVL property holds',
    message: bad.length ? `Unbalanced nodes: ${bad.map((node) => node.label).join(', ')}.` : 'Every balance factor is -1, 0, or 1, so the tree is height-balanced.',
    result: bad.length ? `${bad.length} unbalanced` : 'AVL valid',
    done: true,
    found: bad.length === 0,
    stats: [{ label: 'Height', value: heights.get(rec.tree.rootId ?? '') ?? 0 }],
  });
};

const buildAvlRotations = (rec: TreeRecorder): void => {
  rotationDemo(rec, '30, 20, null, 10', 'LL', [
    () => rotateRight(rec, rec.tree.nodes.find((node) => node.label === '30')?.id ?? ''),
  ]);
  rotationDemo(rec, '10, null, 20, null, 30', 'RR', [
    () => rotateLeft(rec, rec.tree.nodes.find((node) => node.label === '10')?.id ?? ''),
  ]);
  rotationDemo(rec, '30, 10, null, null, 20', 'LR', [
    () => rotateLeft(rec, rec.tree.nodes.find((node) => node.label === '10')?.id ?? ''),
    () => rotateRight(rec, rec.tree.nodes.find((node) => node.label === '30')?.id ?? ''),
  ]);
  rotationDemo(rec, '10, null, 30, null, 20', 'RL', [
    () => rotateRight(rec, rec.tree.nodes.find((node) => node.label === '30')?.id ?? ''),
    () => rotateLeft(rec, rec.tree.nodes.find((node) => node.label === '10')?.id ?? ''),
  ]);
  rec.push({
    operation: 'Rotation summary',
    message: 'LL and RR need one rotation. LR and RL need two rotations: first straighten the child, then rotate the original pivot.',
    result: 'LL · RR · LR · RL demonstrated',
    done: true,
    found: true,
    panels: [
      { title: 'LL', values: ['right rotation'] },
      { title: 'RR', values: ['left rotation'] },
      { title: 'LR', values: ['left then right'] },
      { title: 'RL', values: ['right then left'] },
    ],
  });
};

const buildAvlInsertDelete = (rec: TreeRecorder, target: string): void => {
  rec.push({
    operation: 'Insert into AVL',
    message: `Search for the insertion point of ${target} and attach it as a leaf. Then retrace the path to find the first unbalanced ancestor.`,
    stats: [{ label: 'Insert', value: target }],
  });
  const inserted = bstInsert(rec, target);
  if (inserted.parent) rec.setNode(inserted.parent.id, 'candidate');
  rec.setNode(inserted.node.id, 'inserted');
  rec.push({
    operation: 'Attach leaf',
    message: `${target} is attached below ${inserted.parent?.label ?? 'the root'}. Insertion can only change balance factors on the ancestor path.`,
    current: inserted.node.id,
    stats: [{ label: 'Height', value: heightMap(rec).get(rec.tree.rootId ?? '') ?? 0 }],
  });
  const insertionRotations = rebalanceAvl(rec, 'The insertion changed the height of this subtree, so rotate to restore the AVL invariant.');
  rec.resetVisuals();
  rec.setNode(inserted.node.id, 'inserted');
  rec.push({
    operation: 'Insertion balanced',
    message: insertionRotations
      ? `Insertion needed ${insertionRotations} rotation${insertionRotations === 1 ? '' : 's'}. The tree is balanced again.`
      : 'The insertion did not violate the AVL invariant, so no rotation was needed.',
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  rec.push({
    operation: 'Preparation for delete',
    message: 'Deleting a leaf can also unbalance ancestors, so apply the same retrace-and-rotate rule after unlinking it.',
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  const deleteNode = [...rec.tree.nodes]
    .reverse()
    .find((node) => node.id !== inserted.node.id && rec.children(node.id).length === 0);
  if (deleteNode) {
    rec.setNode(deleteNode.id, 'deleted');
    rec.push({
      operation: 'Delete leaf',
      message: `Delete leaf ${deleteNode.label} by unlinking it. Then recompute heights and balance factors along the path to the root.`,
      current: deleteNode.id,
    });
    rec.removeSubtree(deleteNode.id);
  }
  const deletionRotations = rebalanceAvl(rec, 'The deletion shortened one branch, so rotate to restore the AVL invariant.');
  rec.resetVisuals();
  const balances = balanceMap(rec);
  rec.tree.nodes.forEach((node) => rec.label(node.id, `bf${balances.get(node.id) ?? 0}`));
  rec.push({
    operation: 'AVL restored',
    message: `After insertion and deletion, every balance factor is in {-1,0,1}. Deletion needed ${deletionRotations} rotation${deletionRotations === 1 ? '' : 's'}. Result height: ${heightMap(rec).get(rec.tree.rootId ?? '') ?? 0}.`,
    result: 'AVL balanced',
    done: true,
    found: true,
    panels: [{ title: 'Balance factors', values: [...balances.entries()].map(([id, balance]) => `${rec.node(id)?.label}:${balance}`) }],
  });
};

const buildHeapBasics = (rec: TreeRecorder): void => {
  const order = bfsIds(rec);
  order.forEach((id, index) => rec.label(id, `i${index}`));
  const valid = order.every((id) => rec.children(id).every((child) => numeric(String(rec.node(id)?.value)) >= numeric(String(child.value))));
  rec.push({
    operation: 'Complete tree',
    message: 'A binary heap is a complete binary tree. Levels fill left to right, so it maps directly to an array with no gaps.',
    panels: [{ title: 'Heap array', values: order.map((id, index) => `[${index}]=${rec.node(id)?.label}`) }],
  });
  order.forEach((id) => {
    const node = rec.node(id);
    const kids = rec.children(id);
    rec.setNode(id, 'active');
    kids.forEach((child) => rec.setNode(child.id, 'candidate'));
    rec.push({
      operation: 'Check heap order',
      message: kids.length
        ? `${node?.label} must be ≥ its children ${kids.map((kid) => kid.label).join(', ')}. ${kids.every((kid) => numeric(String(node?.value)) >= numeric(String(kid.value))) ? 'This parent is valid.' : 'This parent violates max-heap order.'}`
        : `${node?.label} is a leaf. Leaves always satisfy heap order.`,
      current: id,
      panels: [{ title: 'Array indexes', values: kids.map((kid) => `${node?.label} → ${kid.label} at index ${order.indexOf(kid.id)}`) }],
    });
    rec.setNode(id, 'visited');
  });
  rec.push({
    operation: valid ? 'Max-heap valid' : 'Heap invalid',
    message: valid ? 'Every parent is at least as large as its children, so this is a valid max heap.' : 'At least one parent is smaller than a child, so the heap property fails.',
    result: valid ? 'Valid max heap' : 'Invalid heap',
    done: true,
    found: valid,
    stats: [{ label: 'Size', value: order.length }, { label: 'Height', value: Math.floor(Math.log2(order.length)) }],
  });
};

const buildHeapOperations = (rec: TreeRecorder, target: string): void => {
  rec.push({
    operation: 'Start max heap',
    message: 'A max heap keeps the largest key at the root. Insertion bubbles up; extraction swaps with the last leaf and sifts down.',
    panels: [{ title: 'Heap array', values: bfsIds(rec).map((id) => rec.node(id)?.label ?? '') }],
  });
  insertHeap(rec, target);
  rec.resetVisuals();
  rec.push({
    operation: 'Insertion complete',
    message: `${target} was inserted at the next complete slot and bubbled up until heap order was restored.`,
    result: `Inserted ${target}`,
    panels: [{ title: 'Heap array', values: bfsIds(rec).map((id) => rec.node(id)?.label ?? '') }],
  });
  const output: string[] = [];
  while (rec.tree.rootId) {
    extractMax(rec, output);
  }
  const ascending = [...output].reverse();
  rec.push({
    operation: 'Heap sort complete',
    message: `Repeated extraction places maxima at the end; reversing the extraction order gives ascending output ${ascending.join(', ')}.`,
    result: ascending.join(', '),
    done: true,
    found: true,
    panels: [{ title: 'Extraction order', values: output }, { title: 'Ascending', values: ascending }],
    stats: [{ label: 'Sorted', value: ascending.length }],
  });
};

const buildTrie = (rec: TreeRecorder, input: string, target: string): void => {
  const words = input
    .split(/[,\s]+/)
    .map((word) => word.trim().toLowerCase())
    .filter(Boolean);
  rec.loadTree(createTrieTree(words));
  rec.push({
    operation: 'Trie root',
    message: 'The root represents the empty prefix. Each edge adds one character; terminal nodes mark complete words.',
    panels: [{ title: 'Words', values: words }],
  });
  words.forEach((word) => {
    let cursor = rec.tree.rootId ? rec.node(rec.tree.rootId) : undefined;
    const path: string[] = [];
    for (const char of word) {
      if (!cursor) break;
      path.push(cursor.label);
      const next = rec.children(cursor.id).find((child) => child.label === char);
      if (!next) break;
      rec.setNode(next.id, 'active');
      rec.setEdgeBetween(cursor.id, next.id, 'active');
      rec.push({
        operation: 'Insert character',
        message: `For "${word}", follow or create the edge for '${char}'. Prefix so far: ${path.join('')}${char}.`,
        current: next.id,
        stats: [{ label: 'Prefix', value: `${path.join('')}${char}` }],
      });
      cursor = next;
    }
    if (cursor) {
      cursor.meta = 'end';
      rec.setNode(cursor.id, 'inserted');
      rec.push({
        operation: 'Mark word end',
        message: `Mark the node for "${word}" as terminal. A terminal node may still have children for longer words.`,
        current: cursor.id,
        panels: [{ title: 'Words', values: words }],
      });
    }
    rec.resetVisuals();
  });
  rec.push({
    operation: 'Build complete',
    message: `${words.length} words share prefixes in this trie. Common prefixes are stored once.`,
    result: `${rec.tree.nodes.length} nodes`,
    panels: [{ title: 'Words', values: words }],
  });
  const path = triePath(rec, target.toLowerCase());
  path.forEach((node) => rec.setNode(node.id, 'active'));
  path.slice(0, -1).forEach((node) => {
    const next = path[path.indexOf(node) + 1];
    rec.setEdgeBetween(node.id, next.id, 'path');
  });
  const terminal = path.length > 0 ? path[path.length - 1] : undefined;
  rec.setNode(terminal?.id ?? '', terminal?.meta === 'end' ? 'found' : 'rejected');
  rec.push({
    operation: 'Search word',
    message: `Walk characters of "${target}". ${terminal && terminal.meta === 'end' ? 'The final node is terminal, so the word exists.' : 'The path ends before a terminal node, so the word is absent.'}`,
    current: terminal?.id,
    result: terminal && terminal.meta === 'end' ? `Found "${target}"` : `Not found "${target}"`,
    done: true,
    found: terminal?.meta === 'end',
    stats: [{ label: 'Length', value: target.length }],
  });
};

const buildLca = (rec: TreeRecorder, source: string, destination: string): void => {
  const first = findByLabel(rec, source);
  const second = findByLabel(rec, destination);
  if (!first || !second) {
    rec.push({
      operation: 'Missing target',
      message: 'Choose two labels that exist in the tree.',
      done: true,
      found: false,
    });
    return;
  }
  rec.push({
    operation: 'Find targets',
    message: `Locate ${first.label} and ${second.label}. LCA is the deepest shared ancestor on their root paths.`,
    current: first.id,
    stats: [{ label: 'Source', value: first.label }, { label: 'Destination', value: second.label }],
  });
  const parent = new Map<string, string | null>();
  const walk = (id: string, parentId: string | null): void => {
    parent.set(id, parentId);
    rec.children(id).forEach((child) => walk(child.id, id));
  };
  if (rec.tree.rootId) walk(rec.tree.rootId, null);
  const ancestors: string[] = [];
  let cursor: string | null = first.id;
  while (cursor) {
    ancestors.push(cursor);
    rec.setNode(cursor, 'active');
    cursor = parent.get(cursor) ?? null;
  }
  rec.push({
    operation: 'Ancestors of source',
    message: `Ancestor path of ${first.label}: ${ancestors.map((id) => rec.node(id)?.label).join(' → ')}.`,
    current: first.id,
    panels: [{ title: 'Ancestors', values: ancestors.map((id) => rec.node(id)?.label ?? '') }],
  });
  let cursor2: string | null = second.id;
  let lcaId = second.id;
  while (cursor2) {
    rec.setNode(cursor2, 'candidate');
    if (ancestors.includes(cursor2)) {
      lcaId = cursor2;
      break;
    }
    cursor2 = parent.get(cursor2) ?? null;
  }
  rec.setNode(lcaId, 'found');
  const firstPath: string[] = [];
  let current: string | null = first.id;
  while (current) {
    firstPath.push(current);
    if (current === lcaId) break;
    current = parent.get(current) ?? null;
  }
  firstPath.forEach((id) => {
    const next = parent.get(id);
    if (next) rec.setEdgeBetween(next, id, 'path');
  });
  rec.push({
    operation: 'Lowest common ancestor',
    message: `Walking up from ${second.label}, the first node that appears on ${first.label}'s ancestor path is ${rec.node(lcaId)?.label}.`,
    current: lcaId,
    result: `LCA(${first.label}, ${second.label}) = ${rec.node(lcaId)?.label}`,
    done: true,
    found: true,
    stats: [{ label: 'LCA', value: rec.node(lcaId)?.label ?? '—' }],
  });
};

const buildDiameterMaxPath = (rec: TreeRecorder): void => {
  rec.push({
    operation: 'Postorder DP',
    message: 'Each subtree reports the best downward branch. At every node, combine the top two child branches to update the diameter and maximum path sum.',
    stats: [{ label: 'Diameter', value: 0 }],
  });
  let bestDiameter = 0;
  let bestPath = -Infinity;
  let bestNode = '';
  const walk = (id: string): { height: number; branch: number } => {
    const node = rec.node(id);
    if (!node) return { height: 0, branch: 0 };
    const children = rec.children(id);
    rec.setNode(id, 'active');
    const childResults = children.map((child) => walk(child.id));
    const heights = childResults.map((result) => result.height + 1).sort((a, b) => b - a);
    const branchSums = childResults.map((result) => Math.max(0, result.branch)).sort((a, b) => b - a);
    const value = numeric(String(node.value));
    const firstHeight = Math.max(0, heights[0] ?? 0);
    const secondHeight = Math.max(0, heights[1] ?? 0);
    const firstSum = branchSums[0] ?? 0;
    const secondSum = branchSums[1] ?? 0;
    const candidateDiameter = firstHeight + secondHeight;
    const candidatePath = value + firstSum + secondSum;
    if (candidateDiameter > bestDiameter) bestDiameter = candidateDiameter;
    if (candidatePath > bestPath) {
      bestPath = candidatePath;
      bestNode = id;
    }
    const height = childResults.length === 0 ? 0 : 1 + Math.max(...childResults.map((result) => result.height));
    const branch = value + Math.max(0, ...childResults.map((result) => result.branch), 0);
    rec.label(id, `h${height} · d${candidateDiameter}`);
    rec.setNode(id, 'visited');
    rec.push({
      operation: 'Combine branches',
      message: `${node.label}: child branch lengths ${heights.join(', ') || 'none'}. The longest path through this node has ${candidateDiameter} edges and node-sum ${candidatePath}.`,
      current: id,
      stats: [{ label: 'Diameter', value: bestDiameter }, { label: 'Path sum', value: bestPath }],
    });
    return { height, branch };
  };
  if (rec.tree.rootId) walk(rec.tree.rootId);
  rec.setNode(bestNode, 'found');
  rec.push({
    operation: 'Longest path',
    message: `Maximum diameter is ${bestDiameter} edges. Maximum node-sum path is ${bestPath}, passing through ${rec.node(bestNode)?.label}.`,
    result: `diameter ${bestDiameter} · max path sum ${bestPath}`,
    done: true,
    found: true,
    stats: [{ label: 'Diameter', value: bestDiameter }, { label: 'Max path sum', value: bestPath }],
  });
};

const buildSegmentTree = (rec: TreeRecorder, input: string, target: string): void => {
  const values = tokensOf(input).map((token) => numeric(token));
  rec.tree = emptyTree('binary');
  rec.resetVisuals();
  const panels = (): { title: string; values: string[] }[] => [
    { title: 'Array', values: values.map((value, index) => `[${index}]=${value}`) },
  ];
  rec.push({
    operation: 'Build segment tree',
    message: 'Each leaf stores one array element. Each internal node stores the sum of its range.',
    panels: panels(),
  });
  const rootId = buildSegmentTreeStructure(rec, values);
  if (!rootId) return;
  rec.resetVisuals();
  rec.setNode(rootId, 'active');
  rec.push({
    operation: 'Build complete',
    message: `The segment tree has ${rec.tree.nodes.length} nodes and height ${heightMap(rec).get(rootId) ?? 0}. Building costs O(n).`,
    panels: panels(),
    stats: [{ label: 'Nodes', value: rec.tree.nodes.length }],
  });
  const query = target
    .split(/[,\s]+/)
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value));
  const queryLeft = Math.max(0, Math.min(...query));
  const queryRight = Math.min(values.length - 1, Math.max(...query));
  rec.push({
    operation: 'Range query',
    message: `Query [${queryLeft},${queryRight}]. Whole covered segments are added; partial segments are split.`,
    panels: panels(),
  });
  const selected: number[] = [];
  segmentQuery(rec, rootId, 0, values.length - 1, queryLeft, queryRight, values, selected);
  const answer = selected.reduce((sum, value) => sum + value, 0);
  rec.push({
    operation: 'Query complete',
    message: `Selected segment sums ${selected.join(' + ') || '0'} give ${answer}.`,
    result: `sum[${queryLeft}..${queryRight}] = ${answer}`,
    panels: panels(),
    stats: [{ label: 'Answer', value: answer }],
  });
  rec.resetVisuals();
  rec.push({
    operation: 'Point update',
    message: 'Update index 3 to value 2, then recompute every ancestor on its path.',
    panels: panels(),
  });
  segmentUpdate(rec, rootId, 0, values.length - 1, 3, 2, values);
  rec.setNode(rootId, 'found');
  rec.push({
    operation: 'Update complete',
    message: `Index 3 now stores 2. The root reflects the new total, and the update touched only O(log n) nodes.`,
    result: `sum[${queryLeft}..${queryRight}] was ${answer}; root now ${rec.node(rootId)?.label}`,
    done: true,
    found: true,
    panels: panels(),
    stats: [{ label: 'Root sum', value: rec.node(rootId)?.label ?? '—' }],
  });
};

const buildFenwick = (rec: TreeRecorder, input: string, target: string): void => {
  const values = tokensOf(input).map((token) => numeric(token));
  const { bit, nodeIds } = createFenwickTree(rec, values);
  const n = values.length;
  const pushValues = (): { title: string; values: string[] }[] => [
    { title: 'Fenwick values', values: bit.slice(1).map((value, index) => `${index + 1}:${value}`) },
  ];
  const prefix = (index: number): number => {
    let total = 0;
    let cursor = index;
    const visited: string[] = [];
    while (cursor > 0) {
      const id = nodeIds[cursor];
      rec.setNode(id, 'active');
      visited.push(`${cursor}:${bit[cursor]}`);
      total += bit[cursor];
      rec.push({
        operation: 'Prefix jump',
        message: `Add node ${cursor} (${bit[cursor]}), then jump to ${cursor - lowbit(cursor)}.`,
        current: id,
        panels: pushValues(),
        stats: [{ label: 'Running sum', value: total }],
      });
      cursor -= lowbit(cursor);
    }
    rec.resetVisuals();
    rec.setNode(rec.tree.rootId ?? '', 'muted');
    return total;
  };
  const index = Math.max(1, Math.min(n, Number(target) || n));
  rec.push({
    operation: 'Prefix sum query',
    message: `Compute prefix(${index}) by walking down with i -= lowbit(i). Each step adds one partial range.`,
    panels: pushValues(),
  });
  const answer = prefix(index);
  rec.push({
    operation: 'Query complete',
    message: `Prefix(${index}) = ${answer}. The number of steps is O(log n).`,
    result: `prefix(${index}) = ${answer}`,
    panels: pushValues(),
    stats: [{ label: 'Answer', value: answer }],
  });
  rec.resetVisuals();
  rec.setNode(rec.tree.rootId ?? '', 'muted');
  rec.push({
    operation: 'Point update',
    message: 'Add 2 to index 3. Walk upward with i += lowbit(i), updating every covering node.',
    panels: pushValues(),
  });
  let cursor = 3;
  while (cursor <= n) {
    bit[cursor] += 2;
    rec.nodeLabels[nodeIds[cursor]] = String(bit[cursor]);
    rec.setNode(nodeIds[cursor], 'candidate');
    rec.push({
      operation: 'Update covering node',
      message: `Node ${cursor} covers index 3, so add 2 to its stored value. New value: ${bit[cursor]}.`,
      current: nodeIds[cursor],
      panels: pushValues(),
    });
    cursor += lowbit(cursor);
  }
  rec.resetVisuals();
  rec.tree.rootId && rec.setNode(rec.tree.rootId, 'muted');
  rec.push({
    operation: 'Fenwick summary',
    message: `Point updates and prefix queries both take O(log n). Range sum [l,r] = prefix(r) − prefix(l−1).`,
    result: `prefix(${index}) = ${answer}; updated index 3 by +2`,
    done: true,
    found: true,
    panels: pushValues(),
    stats: [{ label: 'Size', value: n }],
  });
};

const algorithmBuilders: Record<
  TreeAlgorithmId,
  (rec: TreeRecorder, input: string, options: TreeOptions, meta: TreeAlgorithmMeta) => void
> = {
  'tree-intro': (rec) => buildIntro(rec),
  'tree-terminology': (rec) => buildTerminology(rec),
  'tree-types': (rec) => buildTypes(rec),
  'binary-properties': (rec) => buildBinaryProperties(rec),
  'tree-representation': (rec) => buildRepresentation(rec),
  'binary-implementation': (rec, _input, options) => buildImplementation(rec, options.target || '10'),
  inorder: (rec) => buildInorder(rec),
  'preorder-postorder': (rec) => buildPreorderPostorder(rec),
  'level-order': (rec) => buildLevelOrder(rec),
  'tree-statistics': (rec) => buildStatistics(rec),
  'bst-intro': (rec) => buildBstIntro(rec),
  'bst-search-insert': (rec, _input, options) => buildBstSearchInsert(rec, options.target || '6'),
  'bst-delete': (rec, _input, options) => buildBstDelete(rec, options.target || '9, 10, 4'),
  'bst-min-max': (rec, _input, options) => buildBstMinMax(rec, options.target || '6'),
  'bst-validate': (rec) => buildBstValidate(rec),
  'avl-basics': (rec) => buildAvlBasics(rec),
  'avl-rotations': (rec) => buildAvlRotations(rec),
  'avl-insert-delete': (rec, _input, options) => buildAvlInsertDelete(rec, options.target || '5'),
  'heap-basics': (rec) => buildHeapBasics(rec),
  'heap-operations': (rec, _input, options) => buildHeapOperations(rec, options.target || '60'),
  trie: (rec, input, options) => buildTrie(rec, input, options.target || 'car'),
  lca: (rec, _input, options, meta) =>
    buildLca(rec, options.source || meta.defaultSource || '', options.destination || meta.defaultDestination || ''),
  'diameter-max-path': (rec) => buildDiameterMaxPath(rec),
  'segment-tree': (rec, input, options) => buildSegmentTree(rec, input, options.target || '2, 5'),
  'fenwick-tree': (rec, input, options) => buildFenwick(rec, input, options.target || '7'),
};

const parseInitialTree = (id: TreeAlgorithmId, input: string, meta: TreeAlgorithmMeta): TreeData => {
  if (id === 'trie') return emptyTree('tidy');
  if (id === 'fenwick-tree') return emptyTree('tidy');
  if (id === 'bst-intro' || id === 'bst-search-insert' || id === 'bst-delete' || id === 'bst-min-max') {
    return buildBst(input);
  }
  if (id === 'avl-basics') return buildBst(input);
  if (id === 'avl-insert-delete') return buildBst(input);
  if (id === 'heap-basics' || id === 'heap-operations') return buildTreeFromValues(tokensOf(input).map((value) => value), 'binary');
  if (id === 'segment-tree') return emptyTree('binary');
  return parseTreeInput(input, meta.defaultLayout);
};

export const getTreeMeta = (id: TreeAlgorithmId): TreeAlgorithmMeta => {
  const meta = treeAlgorithmMeta.get(id);
  if (!meta) throw new Error(`Unknown tree algorithm: ${id}`);
  return meta;
};

export const buildTreeSteps = (id: TreeAlgorithmId, input: string, options: TreeOptions = {}): TreeVizStep[] => {
  const meta = getTreeMeta(id);
  const source = input.trim() || meta.defaultInput;
  const tree = parseInitialTree(id, source, meta);
  const rec = new TreeRecorder(tree, meta, options);
  const builder = algorithmBuilders[id];
  builder(rec, source, options, meta);
  return rec.steps.length
    ? rec.steps
    : [
        {
          tree: rec.tree,
          positions: layoutTree(rec.tree),
          nodeStates: Object.fromEntries(rec.tree.nodes.map((node) => [node.id, 'neutral' as const])),
          edgeStates: Object.fromEntries(rec.tree.edges.map((edge) => [edge.id, 'normal' as const])),
          nodeLabels: {},
          nodeGroups: {},
          visited: [],
          queue: [],
          stack: [],
          order: [],
          panels: [],
          operation: 'No steps',
          message: 'No execution steps were generated for this tree.',
          stats: [],
          inputSummary: treeSummary(rec.tree),
          done: true,
          found: false,
        },
      ];
};
