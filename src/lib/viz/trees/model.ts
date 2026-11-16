import type { TreeData, TreeEdge, TreeLayoutMode, TreeNode, TreePoint } from './types';

const NULL_TOKENS = new Set(['null', 'nil', 'none', '#', '_', '-', '∅']);

const numericValue = (label: string): number | string => {
  const value = Number(label);
  return label.trim() !== '' && Number.isFinite(value) ? value : label;
};

const makeNode = (id: string, label: string): TreeNode => ({
  id,
  label,
  value: numericValue(label),
});

export const cloneTree = (tree: TreeData): TreeData => ({
  rootId: tree.rootId,
  layout: tree.layout,
  nodes: tree.nodes.map((node) => ({ ...node })),
  edges: tree.edges.map((edge) => ({ ...edge })),
});

export const emptyTree = (layout: TreeLayoutMode = 'binary'): TreeData => ({
  rootId: null,
  nodes: [],
  edges: [],
  layout,
});

const parseLevelOrder = (input: string, layout: TreeLayoutMode): TreeData => {
  const tokens = input
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter(Boolean);
  const tree = emptyTree(layout);
  const queue: string[] = [];
  const rootToken = tokens[0];
  if (!rootToken || NULL_TOKENS.has(rootToken.toLowerCase())) return tree;
  const root: TreeNode = makeNode('n0', rootToken);
  tree.nodes.push(root);
  tree.rootId = root.id;
  queue.push(root.id);
  let tokenIndex = 1;
  let parentIndex = 0;
  let side: 'left' | 'right' = 'left';
  while (tokenIndex < tokens.length && parentIndex < queue.length) {
    const parentId = queue[parentIndex];
    const token = tokens[tokenIndex];
    tokenIndex += 1;
    if (!NULL_TOKENS.has(token.toLowerCase())) {
      const child: TreeNode = makeNode(`n${tree.nodes.length}`, token);
      tree.nodes.push(child);
      tree.edges.push({
        id: `e-${parentId}-${side}-${child.id}`,
        from: parentId,
        to: child.id,
        side,
      });
      queue.push(child.id);
    }
    if (side === 'left') {
      side = 'right';
    } else {
      side = 'left';
      parentIndex += 1;
    }
  }
  return tree;
};

const parseHierarchy = (input: string, layout: TreeLayoutMode): TreeData => {
  const tree = emptyTree(layout);
  const idByLabel = new Map<string, string>();
  const ensure = (label: string): string => {
    const existing = idByLabel.get(label);
    if (existing) return existing;
    const id = `n${tree.nodes.length}`;
    tree.nodes.push(makeNode(id, label));
    idByLabel.set(label, id);
    return id;
  };
  const clauses = input.split(/[;\n]+/).map((part) => part.trim()).filter(Boolean);
  clauses.forEach((clause) => {
    const match = clause.match(/^([A-Za-z0-9_']+)\s*\(([^)]*)\)\s*$/);
    if (!match) {
      if (/^[A-Za-z0-9_']+$/.test(clause)) ensure(clause);
      return;
    }
    const parentId = ensure(match[1]);
    if (!tree.rootId) tree.rootId = parentId;
    match[2]
      .split(',')
      .map((child) => child.trim())
      .filter(Boolean)
      .forEach((child) => {
        const childId = ensure(child);
        tree.edges.push({ id: `e-${parentId}-${childId}`, from: parentId, to: childId });
      });
  });
  if (tree.nodes.length > 0 && !tree.rootId) tree.rootId = tree.nodes[0].id;
  return tree;
};

const parseEdgeList = (input: string): TreeData => {
  const tree = emptyTree('tidy');
  const idByLabel = new Map<string, string>();
  const ensure = (label: string): string => {
    const existing = idByLabel.get(label);
    if (existing) return existing;
    const id = `n${tree.nodes.length}`;
    tree.nodes.push(makeNode(id, label));
    idByLabel.set(label, id);
    return id;
  };
  input
    .split(/[;\n]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .forEach((part) => {
      const match = part.match(/^([A-Za-z0-9_']+)\s*(?:->|-|—)\s*([A-Za-z0-9_']+)$/);
      if (!match) {
        if (/^[A-Za-z0-9_']+$/.test(part)) ensure(part);
        return;
      }
      const from = ensure(match[1]);
      const to = ensure(match[2]);
      if (!tree.rootId) tree.rootId = from;
      tree.edges.push({ id: `e-${from}-${to}`, from, to });
    });
  return tree;
};

export const parseTreeInput = (input: string, layout: TreeLayoutMode = 'binary'): TreeData => {
  const trimmed = input.trim();
  if (!trimmed) return emptyTree(layout);
  if (trimmed.includes('(') && trimmed.includes(')')) {
    return parseHierarchy(trimmed, layout === 'binary' ? 'tidy' : layout);
  }
  if (/(?:->|—|\w\s*-\s*\w)/.test(trimmed)) return parseEdgeList(trimmed);
  return parseLevelOrder(trimmed, layout);
};

export const buildTreeFromValues = (
  values: (number | string | null)[],
  layout: TreeLayoutMode = 'binary',
): TreeData => treeFromArray(values, layout);

export const treeFromArray = (values: (number | string | null)[], layout: TreeLayoutMode = 'binary'): TreeData => {
  const tree = emptyTree(layout);
  if (!values.length) return tree;
  const nodes: (TreeNode | null)[] = values.map((value, index) =>
    value === null || value === undefined ? null : makeNode(`n${index}`, String(value)),
  );
  tree.nodes = nodes.filter((node): node is TreeNode => Boolean(node));
  tree.rootId = nodes[0]?.id ?? null;
  nodes.forEach((node, index) => {
    if (!node) return;
    const left = nodes[index * 2 + 1];
    const right = nodes[index * 2 + 2];
    if (left) tree.edges.push({ id: `e-${node.id}-left-${left.id}`, from: node.id, to: left.id, side: 'left' });
    if (right) tree.edges.push({ id: `e-${node.id}-right-${right.id}`, from: node.id, to: right.id, side: 'right' });
  });
  return tree;
};

export const serializeTree = (tree: TreeData): string => {
  if (!tree.rootId) return '';
  if (tree.layout === 'tidy') {
    const childMap = childrenByParent(tree);
    return tree.nodes
      .filter((node) => (childMap.get(node.id) ?? []).length > 0)
      .map((node) => {
        const kids = (childMap.get(node.id) ?? []).map((child) => child.label);
        return `${node.label}(${kids.join(',')})`;
      })
      .join('; ');
  }
  const childMap = childrenByParent(tree);
  const output: string[] = [];
  const queue: (string | null)[] = [tree.rootId];
  const nodeById = new Map(tree.nodes.map((node) => [node.id, node]));
  while (queue.length) {
    const id = queue.shift() ?? null;
    if (!id) {
      output.push('null');
      continue;
    }
    const node = nodeById.get(id);
    if (!node) continue;
    output.push(node.label);
    const kids = childMap.get(id) ?? [];
    const left = kids.find((child) => (tree.edges.find((edge) => edge.to === child.id)?.side ?? 'left') === 'left');
    const right = kids.find((child) => child !== left);
    queue.push(left?.id ?? null, right?.id ?? null);
  }
  while (output.length && output[output.length - 1] === 'null') output.pop();
  return output.join(', ');
};

export const nodeById = (tree: TreeData, id?: string | null): TreeNode | undefined =>
  id ? tree.nodes.find((node) => node.id === id) : undefined;

export const childrenByParent = (tree: TreeData): Map<string, TreeNode[]> => {
  const map = new Map<string, TreeNode[]>();
  tree.nodes.forEach((node) => map.set(node.id, []));
  tree.edges.forEach((edge) => {
    const child = nodeById(tree, edge.to);
    if (child) {
      const children = map.get(edge.from) ?? [];
      children.push(child);
      map.set(edge.from, children);
    }
  });
  map.forEach((children) => {
    children.sort((a, b) => {
      const edgeA = tree.edges.find((edge) => edge.to === a.id);
      const edgeB = tree.edges.find((edge) => edge.to === b.id);
      return (edgeA?.side === 'left' ? -1 : 1) - (edgeB?.side === 'left' ? -1 : 1);
    });
  });
  return map;
};

export const parentByChild = (tree: TreeData): Map<string, string> => {
  const map = new Map<string, string>();
  tree.edges.forEach((edge) => map.set(edge.to, edge.from));
  return map;
};

export const edgeBetween = (tree: TreeData, from: string, to: string): TreeEdge | undefined =>
  tree.edges.find((edge) => edge.from === from && edge.to === to);

export const treeHeight = (tree: TreeData): number => {
  if (!tree.rootId) return 0;
  const children = childrenByParent(tree);
  const visit = (id: string): number => {
    const kids = children.get(id) ?? [];
    return kids.length === 0 ? 1 : 1 + Math.max(...kids.map((kid) => visit(kid.id)));
  };
  return visit(tree.rootId);
};

export const leafCount = (tree: TreeData): number => {
  const children = childrenByParent(tree);
  return tree.nodes.filter((node) => (children.get(node.id) ?? []).length === 0).length;
};

export const treeSummary = (tree: TreeData): string => {
  if (!tree.rootId) return 'Empty tree';
  return `${tree.nodes.length} nodes · height ${treeHeight(tree)} · ${leafCount(tree)} leaves`;
};

const normalize = (raw: Map<string, TreePoint>): Record<string, TreePoint> => {
  if (raw.size === 0) return {};
  const points = Array.from(raw.values());
  const minX = Math.min(...points.map((point) => point.x));
  const maxX = Math.max(...points.map((point) => point.x));
  const minY = Math.min(...points.map((point) => point.y));
  const maxY = Math.max(...points.map((point) => point.y));
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const result: Record<string, TreePoint> = {};
  raw.forEach((point, id) => {
    result[id] = {
      x: raw.size === 1 || spanX === 0 ? 0.5 : 0.07 + ((point.x - minX) / spanX) * 0.86,
      y: spanY === 0 ? 0.5 : 0.08 + ((point.y - minY) / spanY) * 0.8,
    };
  });
  return result;
};

const binaryLayout = (tree: TreeData): Record<string, TreePoint> => {
  if (!tree.rootId) return {};
  const children = childrenByParent(tree);
  const raw = new Map<string, TreePoint>();
  let index = 0;
  let maxDepth = 0;
  const visit = (id: string, depth: number): void => {
    maxDepth = Math.max(maxDepth, depth);
    const kids = children.get(id) ?? [];
    if (kids[0]) visit(kids[0].id, depth + 1);
    raw.set(id, { x: index, y: depth });
    index += 1;
    if (kids[1]) visit(kids[1].id, depth + 1);
    kids.slice(2).forEach((kid) => visit(kid.id, depth + 1));
  };
  visit(tree.rootId, 0);
  const missing = tree.nodes.filter((node) => !raw.has(node.id));
  missing.forEach((node) => {
    raw.set(node.id, { x: index, y: maxDepth + 1 });
    index += 1;
  });
  return normalize(raw);
};

const tidyLayout = (tree: TreeData): Record<string, TreePoint> => {
  if (!tree.rootId) return {};
  const children = childrenByParent(tree);
  const raw = new Map<string, TreePoint>();
  let cursor = 0;
  const place = (id: string, depth: number): number => {
    const kids = children.get(id) ?? [];
    if (kids.length === 0) {
      const x = cursor;
      cursor += 1;
      raw.set(id, { x, y: depth });
      return x;
    }
    const centers = kids.map((kid) => place(kid.id, depth + 1));
    const x = (centers[0] + centers[centers.length - 1]) / 2;
    raw.set(id, { x, y: depth });
    return x;
  };
  place(tree.rootId, 0);
  const maxDepth = Math.max(...Array.from(raw.values()).map((point) => point.y));
  tree.nodes
    .filter((node) => !raw.has(node.id))
    .forEach((node) => {
      raw.set(node.id, { x: cursor, y: maxDepth + 1 });
      cursor += 1;
    });
  return normalize(raw);
};

export const layoutTree = (tree: TreeData): Record<string, TreePoint> =>
  tree.layout === 'binary' ? binaryLayout(tree) : tidyLayout(tree);
