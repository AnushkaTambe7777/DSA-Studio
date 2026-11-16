import type {
  GraphAlgorithmMeta,
  GraphData,
  GraphEdge,
  GraphLayoutMode,
  GraphNode,
  GraphPoint,
} from './types';

const EDGE_PATTERN = /^\s*([A-Za-z0-9_]+)\s*(->|→|--|-)\s*([A-Za-z0-9_]+)\s*(?:[:=]\s*(-?\d+(?:\.\d+)?))?\s*$/;
const NODE_PATTERN = /^\s*([A-Za-z0-9_]+)\s*$/;

export const cloneGraph = (graph: GraphData): GraphData => ({
  nodes: graph.nodes.map((node) => ({ ...node })),
  edges: graph.edges.map((edge) => ({ ...edge })),
  directed: graph.directed,
  weighted: graph.weighted,
});

export const edgeKey = (edge: GraphEdge, directed: boolean): string =>
  directed ? `${edge.from}->${edge.to}` : [edge.from, edge.to].sort().join('--');

export const parseGraphInput = (input: string): GraphData => {
  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];
  let directed = false;
  let weighted = false;

  const addNode = (id: string) => {
    if (!nodes.has(id)) nodes.set(id, { id });
  };

  const parts = input
    .split(/[;\n,]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  parts.forEach((part, index) => {
    const lower = part.toLowerCase();
    if (lower.startsWith('source=') || lower.startsWith('src=') || lower.startsWith('start=') || lower.startsWith('destination=') || lower.startsWith('dest=')) {
      return;
    }

    const edgeMatch = part.match(EDGE_PATTERN);
    if (edgeMatch) {
      const [, from, arrow, to, weightText] = edgeMatch;
      addNode(from);
      addNode(to);
      if (arrow === '->' || arrow === '→') directed = true;
      const weight = weightText === undefined ? undefined : Number(weightText);
      if (weight !== undefined && Number.isFinite(weight)) weighted = true;
      edges.push({
        id: `e${index}`,
        from,
        to,
        weight: Number.isFinite(weight) ? weight : undefined,
        directed: arrow === '->' || arrow === '→',
      });
      return;
    }

    const nodeMatch = part.match(NODE_PATTERN);
    if (nodeMatch) addNode(nodeMatch[1]);
  });

  if (edges.some((edge) => edge.directed)) directed = true;
  if (edges.some((edge) => edge.weight !== undefined)) weighted = true;

  return {
    nodes: Array.from(nodes.values()),
    edges,
    directed,
    weighted,
  };
};

export const serializeGraph = (graph: GraphData): string => {
  const edgeParts = graph.edges.map((edge) => {
    const arrow = graph.directed || edge.directed ? '->' : '-';
    const weight = graph.weighted && edge.weight !== undefined ? `:${edge.weight}` : '';
    return `${edge.from}${arrow}${edge.to}${weight}`;
  });
  const connected = new Set<string>();
  graph.edges.forEach((edge) => {
    connected.add(edge.from);
    connected.add(edge.to);
  });
  const isolated = graph.nodes.filter((node) => !connected.has(node.id)).map((node) => node.id);
  return [...edgeParts, ...isolated].join('; ');
};

export const graphSummary = (graph: GraphData): string => {
  const weightText = graph.weighted ? 'weighted' : 'unweighted';
  const directionText = graph.directed ? 'directed' : 'undirected';
  return `${graph.nodes.length} vertices, ${graph.edges.length} edges · ${directionText} · ${weightText}`;
};

export interface AdjacencyEntry {
  to: string;
  weight: number;
  edgeId: string;
}

export const buildAdjacency = (graph: GraphData): Map<string, AdjacencyEntry[]> => {
  const adjacency = new Map<string, AdjacencyEntry[]>();
  graph.nodes.forEach((node) => adjacency.set(node.id, []));
  graph.edges.forEach((edge) => {
    if (!adjacency.has(edge.from)) adjacency.set(edge.from, []);
    if (!adjacency.has(edge.to)) adjacency.set(edge.to, []);
    adjacency.get(edge.from)!.push({
      to: edge.to,
      weight: edge.weight ?? 1,
      edgeId: edge.id,
    });
    if (!graph.directed && !edge.directed) {
      adjacency.get(edge.to)!.push({
        to: edge.from,
        weight: edge.weight ?? 1,
        edgeId: edge.id,
      });
    }
  });
  return adjacency;
};

export const buildMatrix = (graph: GraphData): (number | string)[][] => {
  const ids = graph.nodes.map((node) => node.id);
  const index = new Map(ids.map((id, i) => [id, i]));
  const matrix: (number | string)[][] = Array.from({ length: ids.length }, (_, row) =>
    Array.from({ length: ids.length }, (_, col) => (row === col ? 0 : '∞')),
  );
  graph.edges.forEach((edge) => {
    const from = index.get(edge.from);
    const to = index.get(edge.to);
    if (from === undefined || to === undefined) return;
    const weight = edge.weight ?? 1;
    matrix[from][to] = weight;
    if (!graph.directed && !edge.directed) matrix[to][from] = weight;
  });
  return matrix;
};

export const matrixHeaders = (graph: GraphData): string[] => graph.nodes.map((node) => node.id);

export const edgeListRows = (graph: GraphData): { from: string; to: string; weight: string }[] =>
  graph.edges.map((edge) => ({
    from: edge.from,
    to: edge.to,
    weight: graph.weighted ? String(edge.weight ?? 1) : '—',
  }));

export const getEdge = (graph: GraphData, edgeId: string): GraphEdge | undefined =>
  graph.edges.find((edge) => edge.id === edgeId);

export const degreeOf = (graph: GraphData, nodeId: string): number =>
  graph.edges.reduce((total, edge) => {
    if (edge.from === nodeId) total += 1;
    if (edge.to === nodeId && (!graph.directed || edge.from !== nodeId)) total += 1;
    return total;
  }, 0);

const normalizePositions = (raw: Map<string, GraphPoint>): Record<string, GraphPoint> => {
  const points = Array.from(raw.values());
  if (points.length === 0) return {};
  const minX = Math.min(...points.map((p) => p.x));
  const maxX = Math.max(...points.map((p) => p.x));
  const minY = Math.min(...points.map((p) => p.y));
  const maxY = Math.max(...points.map((p) => p.y));
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const result: Record<string, GraphPoint> = {};
  raw.forEach((point, id) => {
    result[id] = {
      x: points.length === 1 ? 0.5 : 0.1 + ((point.x - minX) / spanX) * 0.8,
      y: points.length === 1 ? 0.5 : 0.12 + ((point.y - minY) / spanY) * 0.76,
    };
  });
  return result;
};

const circularLayout = (graph: GraphData): Record<string, GraphPoint> => {
  const result: Record<string, GraphPoint> = {};
  const n = Math.max(1, graph.nodes.length);
  graph.nodes.forEach((node, index) => {
    const angle = -Math.PI / 2 + (index / n) * Math.PI * 2;
    result[node.id] = {
      x: 0.5 + Math.cos(angle) * (n <= 2 ? 0.24 : 0.38),
      y: 0.5 + Math.sin(angle) * (n <= 2 ? 0.18 : 0.36),
    };
  });
  return result;
};

const gridLayout = (graph: GraphData): Record<string, GraphPoint> => {
  const result: Record<string, GraphPoint> = {};
  const n = Math.max(1, graph.nodes.length);
  const cols = Math.ceil(Math.sqrt(n));
  const rows = Math.ceil(n / cols);
  graph.nodes.forEach((node, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    result[node.id] = {
      x: cols === 1 ? 0.5 : 0.12 + (col / (cols - 1)) * 0.76,
      y: rows === 1 ? 0.5 : 0.12 + (row / (rows - 1)) * 0.76,
    };
  });
  return result;
};

const hierarchicalLayout = (graph: GraphData): Record<string, GraphPoint> | null => {
  const adjacency = buildAdjacency(graph);
  const levels = new Map<string, number>();
  const queue: string[] = [];

  if (graph.directed) {
    const indegree = new Map(graph.nodes.map((node) => [node.id, 0]));
    graph.edges.forEach((edge) => {
      if (indegree.has(edge.to)) indegree.set(edge.to, (indegree.get(edge.to) ?? 0) + 1);
    });
    indegree.forEach((value, id) => {
      if (value === 0) {
        levels.set(id, 0);
        queue.push(id);
      }
    });
    if (queue.length === 0) return null;
    let cursor = 0;
    let processed = 0;
    while (cursor < queue.length) {
      const current = queue[cursor++];
      processed += 1;
      const level = levels.get(current) ?? 0;
      adjacency.get(current)?.forEach((entry) => {
        levels.set(entry.to, Math.max(levels.get(entry.to) ?? 0, level + 1));
        const remaining = (indegree.get(entry.to) ?? 0) - 1;
        indegree.set(entry.to, remaining);
        if (remaining === 0) queue.push(entry.to);
      });
    }
    if (processed !== graph.nodes.length) return null;
  } else {
    graph.nodes.forEach((node) => {
      if (levels.has(node.id)) return;
      const rootLevel = levels.size === 0 ? 0 : 0;
      levels.set(node.id, rootLevel);
      const localQueue = [node.id];
      let cursor = 0;
      while (cursor < localQueue.length) {
        const current = localQueue[cursor++];
        const level = levels.get(current) ?? 0;
        adjacency.get(current)?.forEach((entry) => {
          if (!levels.has(entry.to)) {
            levels.set(entry.to, level + 1);
            localQueue.push(entry.to);
          }
        });
      }
    });
  }

  const grouped = new Map<number, string[]>();
  levels.forEach((level, id) => {
    if (!grouped.has(level)) grouped.set(level, []);
    grouped.get(level)!.push(id);
  });
  const maxLevel = Math.max(0, ...Array.from(grouped.keys()));
  const result: Record<string, GraphPoint> = {};
  grouped.forEach((ids, level) => {
    ids.forEach((id, index) => {
      result[id] = {
        x: ids.length === 1 ? 0.5 : 0.12 + (index / (ids.length - 1)) * 0.76,
        y: maxLevel === 0 ? 0.5 : 0.12 + (level / maxLevel) * 0.76,
      };
    });
  });
  return result;
};

const forceLayout = (graph: GraphData): Record<string, GraphPoint> => {
  const n = graph.nodes.length;
  if (n === 0) return {};
  if (n === 1) return { [graph.nodes[0].id]: { x: 0.5, y: 0.5 } };
  const positions = new Map<string, GraphPoint>();
  graph.nodes.forEach((node, index) => {
    const angle = (index / n) * Math.PI * 2;
    positions.set(node.id, {
      x: 0.5 + Math.cos(angle) * 0.22,
      y: 0.5 + Math.sin(angle) * 0.22,
    });
  });
  const ids = graph.nodes.map((node) => node.id);
  const area = 1;
  const k = Math.sqrt(area / n) * 0.55;
  const adjacency = buildAdjacency(graph);

  for (let iteration = 0; iteration < 260; iteration += 1) {
    const displacement = new Map<string, GraphPoint>(ids.map((id) => [id, { x: 0, y: 0 }]));
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const a = positions.get(ids[i])!;
        const b = positions.get(ids[j])!;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 0.001) {
          dx = (i - j) * 0.001 + 0.001;
          dy = 0.001;
          distance = Math.sqrt(dx * dx + dy * dy);
        }
        const force = (k * k) / distance;
        const da = displacement.get(ids[i])!;
        const db = displacement.get(ids[j])!;
        da.x += (dx / distance) * force;
        da.y += (dy / distance) * force;
        db.x -= (dx / distance) * force;
        db.y -= (dy / distance) * force;
      }
    }
    graph.edges.forEach((edge) => {
      const a = positions.get(edge.from);
      const b = positions.get(edge.to);
      if (!a || !b) return;
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distance = Math.max(0.001, Math.sqrt(dx * dx + dy * dy));
      const force = (distance * distance) / k;
      const da = displacement.get(edge.from);
      const db = displacement.get(edge.to);
      if (!da || !db) return;
      da.x -= (dx / distance) * force;
      da.y -= (dy / distance) * force;
      db.x += (dx / distance) * force;
      db.y += (dy / distance) * force;
    });
    const temperature = 0.09 * (1 - iteration / 260);
    ids.forEach((id) => {
      const point = positions.get(id)!;
      const move = displacement.get(id)!;
      const length = Math.max(0.001, Math.sqrt(move.x * move.x + move.y * move.y));
      point.x = Math.min(0.94, Math.max(0.06, point.x + (move.x / length) * Math.min(length, temperature)));
      point.y = Math.min(0.94, Math.max(0.06, point.y + (move.y / length) * Math.min(length, temperature)));
    });
    if (adjacency.size === 0) break;
  }

  return normalizePositions(positions);
};

export const layoutGraph = (graph: GraphData, mode: GraphLayoutMode): Record<string, GraphPoint> => {
  if (graph.nodes.length === 0) return {};
  if (graph.nodes.length === 1) return { [graph.nodes[0].id]: { x: 0.5, y: 0.5 } };
  if (mode === 'circular') return circularLayout(graph);
  if (mode === 'grid') return gridLayout(graph);
  if (mode === 'hierarchical') {
    const hierarchical = hierarchicalLayout(graph);
    if (hierarchical) return normalizePositions(new Map(Object.entries(hierarchical)));
  }
  return forceLayout(graph);
};

export const validateGraph = (graph: GraphData, meta: GraphAlgorithmMeta, options: { source?: string; destination?: string }): string[] => {
  const errors: string[] = [];
  const ids = new Set(graph.nodes.map((node) => node.id));
  const isFundamental = ['intro', 'terminology', 'types', 'representation', 'properties'].includes(meta.id);
  if (graph.nodes.length === 0) errors.push('Add at least one vertex.');
  if (!isFundamental && meta.directed && !graph.directed) errors.push('This algorithm requires a directed graph.');
  if (!isFundamental && !meta.directed && graph.directed) errors.push('This algorithm requires an undirected graph.');
  if (meta.requiresSource && (!options.source || !ids.has(options.source))) errors.push('Choose a valid source vertex.');
  if (meta.requiresDestination && (!options.destination || !ids.has(options.destination))) errors.push('Choose a valid destination vertex.');
  if (!isFundamental && meta.weighted && !graph.weighted) errors.push('This algorithm expects edge weights.');
  if (!isFundamental && meta.weighted && graph.edges.some((edge) => edge.weight === undefined)) {
    errors.push('Every edge needs a weight for this algorithm.');
  }
  if (meta.id === 'dijkstra' && graph.edges.some((edge) => (edge.weight ?? 0) < 0)) {
    errors.push('Dijkstra cannot process negative edge weights. Use Bellman-Ford instead.');
  }
  if ((meta.id === 'topological-kahn' || meta.id === 'topological-dfs' || meta.id === 'dag-shortest') && graph.edges.some((edge) => !edge.directed)) {
    errors.push('Topological ordering requires every edge to be directed.');
  }
  if (graph.directed && graph.edges.some((edge) => !edge.directed)) {
    errors.push('Mixed directed and undirected edges are not supported in one graph.');
  }
  return errors;
};

export const randomGraph = (directed: boolean, weighted: boolean, nodeCount = 7): GraphData => {
  const ids = Array.from({ length: nodeCount }, (_, index) => String.fromCharCode(65 + index));
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();
  const add = (from: string, to: string) => {
    const key = directed ? `${from}->${to}` : [from, to].sort().join('--');
    if (seen.has(key) || from === to) return;
    seen.add(key);
    edges.push({
      id: `e${edges.length}`,
      from,
      to,
      weight: weighted ? 1 + Math.floor(Math.random() * 9) : undefined,
      directed,
    });
  };
  for (let i = 1; i < ids.length; i += 1) {
    add(ids[Math.floor(Math.random() * i)], ids[i]);
  }
  const extra = Math.floor(nodeCount * 1.1);
  for (let i = 0; i < extra; i += 1) {
    add(ids[Math.floor(Math.random() * ids.length)], ids[Math.floor(Math.random() * ids.length)]);
  }
  return {
    nodes: ids.map((id) => ({ id })),
    edges,
    directed,
    weighted,
  };
};

export const findFirstNode = (graph: GraphData): string | undefined => graph.nodes[0]?.id;
