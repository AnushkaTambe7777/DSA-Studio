import type { GraphAlgorithmId, GraphAlgorithmMeta, GraphData, GraphOptions, GraphVizStep } from './types';
import { GraphRecorder, INF, edgeBetween, initialDsu, sortedNeighbors } from './engine';
import { buildMatrix, degreeOf, matrixHeaders, parseGraphInput } from './model';

const firstNode = (graph: GraphData): string => graph.nodes[0]?.id ?? '';

const sourceOf = (graph: GraphData, meta: GraphAlgorithmMeta, options: GraphOptions): string =>
  options.source || meta.defaultSource || firstNode(graph);

const destinationOf = (graph: GraphData, meta: GraphAlgorithmMeta, options: GraphOptions): string =>
  options.destination || meta.defaultDestination || graph.nodes[graph.nodes.length - 1]?.id || firstNode(graph);

const distanceLabel = (value: number | string | undefined): string => {
  if (value === undefined) return INF;
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : INF;
  return value;
};

const syncDistanceLabels = (rec: GraphRecorder): void => {
  rec.graph.nodes.forEach((node) => {
    rec.nodeLabels[node.id] = distanceLabel(rec.distances[node.id]);
  });
};

const pathFromParents = (parents: Record<string, string | null>, destination: string): string[] => {
  const path: string[] = [];
  let cursor: string | null = destination;
  const seen = new Set<string>();
  while (cursor && !seen.has(cursor)) {
    path.push(cursor);
    seen.add(cursor);
    cursor = parents[cursor] ?? null;
  }
  return path.reverse();
};

const highlightPath = (rec: GraphRecorder, path: string[], state: 'tree' | 'path' = 'path'): void => {
  for (let index = 0; index < path.length - 1; index += 1) {
    const edgeId = edgeBetween(rec.graph, path[index], path[index + 1]);
    if (edgeId) rec.setEdge(edgeId, state);
  }
  path.forEach((id) => rec.setNode(id, 'visited'));
};

const findRoot = (parent: Record<string, string>, node: string): string => {
  let root = node;
  while (parent[root] !== root) root = parent[root];
  let cursor = node;
  while (parent[cursor] !== cursor) {
    const next = parent[cursor];
    parent[cursor] = root;
    cursor = next;
  }
  return root;
};

const unionRoots = (parent: Record<string, string>, rank: Record<string, number>, size: Record<string, number>, a: string, b: string): boolean => {
  let rootA = findRoot(parent, a);
  let rootB = findRoot(parent, b);
  if (rootA === rootB) return false;
  if (rank[rootA] < rank[rootB]) [rootA, rootB] = [rootB, rootA];
  parent[rootB] = rootA;
  size[rootA] += size[rootB];
  if (rank[rootA] === rank[rootB]) rank[rootA] += 1;
  return true;
};

const kruskalLike = (rec: GraphRecorder, conceptual: boolean): GraphVizStep[] => {
  const sorted = [...rec.graph.edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1) || a.from.localeCompare(b.from) || a.to.localeCompare(b.to));
  const dsu = initialDsu(rec.graph);
  rec.dsu = dsu;
  let mstWeight = 0;
  const accepted: string[] = [];
  const rejected: string[] = [];
  const labelParents = () => {
    rec.graph.nodes.forEach((node) => {
      rec.nodeLabels[node.id] = dsu.parent[node.id] === node.id ? 'root' : dsu.parent[node.id];
    });
  };
  labelParents();
  rec.push({
    operation: 'Initialize',
    message: conceptual
      ? 'A spanning tree connects every vertex without cycles. Sort the edges by weight, then accept the cheapest edge that does not create a cycle.'
      : 'Sort all edges by weight. Each union-find check decides whether an edge connects two different components.',
    stats: [{ label: 'Edges', value: rec.graph.edges.length }, { label: 'MST weight', value: 0 }],
  });

  sorted.forEach((edge, index) => {
    rec.currentEdge = edge.id;
    rec.setEdge(edge.id, 'candidate');
    rec.setNode(edge.from, 'candidate');
    rec.setNode(edge.to, 'candidate');
    rec.push({
      operation: 'Consider edge',
      message: `Candidate ${index + 1}: ${edge.from} — ${edge.to} (weight ${edge.weight ?? 1}). Check whether both endpoints already share a component.`,
      stats: [{ label: 'Edge', value: `${edge.from}—${edge.to}` }, { label: 'Weight', value: edge.weight ?? 1 }, { label: 'MST weight', value: mstWeight }],
    });
    const acceptedEdge = unionRoots(dsu.parent, dsu.rank, dsu.size, edge.from, edge.to);
    labelParents();
    if (acceptedEdge) {
      mstWeight += edge.weight ?? 1;
      accepted.push(edge.id);
      rec.mstWeight = mstWeight;
      rec.setEdge(edge.id, 'tree');
      rec.setNode(edge.from, 'visited');
      rec.setNode(edge.to, 'visited');
      rec.push({
        operation: 'Accept edge',
        message: `${edge.from} and ${edge.to} were in different components, so the edge is safe. Add it to the MST and merge the components.`,
        stats: [{ label: 'MST edges', value: accepted.length }, { label: 'MST weight', value: mstWeight }],
      });
    } else {
      rejected.push(edge.id);
      rec.setEdge(edge.id, 'rejected');
      rec.push({
        operation: 'Reject edge',
        message: `${edge.from} and ${edge.to} already share a component. Adding this edge would create a cycle, so reject it.`,
        stats: [{ label: 'Rejected', value: rejected.length }, { label: 'MST weight', value: mstWeight }],
      });
    }
    rec.setNode(edge.from, 'visited');
    rec.setNode(edge.to, 'visited');
  });

  const result = accepted.length === rec.graph.nodes.length - 1
    ? `MST weight ${mstWeight}`
    : `Minimum spanning forest · weight ${mstWeight}`;
  rec.result = result;
  rec.push({
    operation: 'Complete',
    message: `${conceptual ? 'MST demonstration complete' : 'Kruskal complete'}. ${accepted.length} edge(s) accepted, ${rejected.length} rejected. ${result}.`,
    stats: [{ label: 'Accepted', value: accepted.length }, { label: 'Rejected', value: rejected.length }, { label: 'MST weight', value: mstWeight }],
    done: true,
    found: true,
  });
  return rec.steps;
};

const buildBfs = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  if (!source) {
    rec.push({ operation: 'Error', message: 'Add a vertex before running BFS.', stats: [], done: true, found: false });
    return;
  }
  const visited = new Set<string>([source]);
  const queue: string[] = [source];
  rec.distances[source] = 0;
  rec.parents[source] = null;
  rec.queue = [...queue];
  rec.visited = [source];
  syncDistanceLabels(rec);
  rec.setNode(source, 'active');
  rec.push({
    operation: 'Initialize',
    message: `Start BFS at ${source}. Mark it visited, set distance 0, and enqueue it.`,
    stats: [{ label: 'Source', value: source }, { label: 'Queue', value: `[${queue.join(', ')}]` }],
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    rec.queue = [...queue];
    rec.current = current;
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Dequeue',
      message: `Dequeue ${current}. Its neighbors are explored next in breadth-first order.`,
      stats: [{ label: 'Current', value: current }, { label: 'Distance', value: distanceLabel(rec.distances[current]) }, { label: 'Queue', value: queue.length ? `[${queue.join(', ')}]` : '[]' }],
    });

    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      rec.setNode(neighbor.to, visited.has(neighbor.to) ? 'visited' : 'candidate');
      if (visited.has(neighbor.to)) {
        rec.push({
          operation: 'Skip neighbor',
          message: `Edge ${current} — ${neighbor.to} leads to an already visited vertex. Skip it to avoid revisiting.`,
          stats: [{ label: 'Neighbor', value: neighbor.to }, { label: 'Visited', value: [...visited].join(', ') }],
        });
        rec.setEdge(neighbor.edgeId, 'normal');
        continue;
      }
      visited.add(neighbor.to);
      rec.visited = [...visited];
      rec.distances[neighbor.to] = Number(rec.distances[current]) + 1;
      rec.parents[neighbor.to] = current;
      queue.push(neighbor.to);
      rec.queue = [...queue];
      syncDistanceLabels(rec);
      rec.setEdge(neighbor.edgeId, 'tree');
      rec.setNode(neighbor.to, 'visited');
      rec.push({
        operation: 'Discover neighbor',
        message: `Discover ${neighbor.to} through ${current}. Mark visited, set distance ${rec.distances[neighbor.to]}, record parent ${current}, and enqueue it.`,
        stats: [{ label: 'Discovered', value: neighbor.to }, { label: 'Distance', value: rec.distances[neighbor.to] }, { label: 'Queue', value: `[${queue.join(', ')}]` }],
      });
    }
    rec.setNode(current, 'visited');
  }

  rec.current = undefined;
  rec.currentEdge = undefined;
  rec.result = `Traversal order: ${rec.visited.join(' → ')}`;
  rec.push({
    operation: 'Complete',
    message: `BFS finished. Every reachable vertex was visited in increasing distance from ${source}.`,
    stats: [{ label: 'Visited', value: rec.visited.length }, { label: 'Order', value: rec.visited.join(' → ') }],
    done: true,
    found: true,
  });
};

const buildDfsRecursive = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  if (!source) {
    rec.push({ operation: 'Error', message: 'Add a vertex before running DFS.', stats: [], done: true, found: false });
    return;
  }
  const visited = new Set<string>();
  const stack: string[] = [];
  const parentEdge = new Map<string, string | undefined>();
  let time = 0;
  rec.push({ operation: 'Initialize', message: `Start recursive DFS at ${source}. The call stack grows as we go deeper.`, stats: [{ label: 'Source', value: source }] });

  const visit = (current: string, fromEdge?: string) => {
    visited.add(current);
    rec.visited = [...visited];
    stack.push(current);
    rec.stack = [...stack];
    time += 1;
    rec.discovery[current] = time;
    rec.parents[current] = stack.length > 1 ? stack[stack.length - 2] : null;
    rec.setNode(current, 'active');
    rec.nodeLabels[current] = `d${time}`;
    rec.push({
      operation: 'Discover',
      message: `Enter ${current}. Mark it discovered at time ${time} and push it onto the recursion stack.`,
      stats: [{ label: 'Current', value: current }, { label: 'Stack', value: `[${stack.join(', ')}]` }, { label: 'Discovery', value: time }],
    });

    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (fromEdge && neighbor.edgeId === fromEdge) continue;
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      rec.setNode(neighbor.to, visited.has(neighbor.to) ? 'visited' : 'candidate');
      if (!visited.has(neighbor.to)) {
        rec.setEdge(neighbor.edgeId, 'tree');
        parentEdge.set(neighbor.to, neighbor.edgeId);
        rec.push({
          operation: 'Explore edge',
          message: `From ${current}, explore edge to ${neighbor.to}. It is unvisited, so recurse deeper.`,
          stats: [{ label: 'Current', value: current }, { label: 'Next', value: neighbor.to }],
        });
        visit(neighbor.to, neighbor.edgeId);
      } else {
        rec.push({
          operation: 'Back edge',
          message: `Edge ${current} — ${neighbor.to} points to a vertex already on the traversal. In an undirected graph this is the parent/back-edge case.`,
          stats: [{ label: 'Current', value: current }, { label: 'Seen', value: neighbor.to }],
        });
        rec.setEdge(neighbor.edgeId, 'normal');
      }
    }

    time += 1;
    rec.finish[current] = time;
    rec.nodeLabels[current] = `d${rec.discovery[current]}/f${time}`;
    rec.setNode(current, 'visited');
    stack.pop();
    rec.stack = [...stack];
    rec.current = stack[stack.length - 1];
    rec.push({
      operation: 'Finish',
      message: `Finish ${current} at time ${time}. Backtrack to ${stack[stack.length - 1] ?? 'the caller'}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Finish', value: time }, { label: 'Stack', value: stack.length ? `[${stack.join(', ')}]` : '[]' }],
    });
  };

  visit(source);
  rec.result = `DFS order: ${rec.visited.join(' → ')}`;
  rec.push({
    operation: 'Complete',
    message: `Recursive DFS finished. Discovery and finish times describe the recursion tree.`,
    stats: [{ label: 'Visited', value: rec.visited.length }, { label: 'Order', value: rec.visited.join(' → ') }],
    done: true,
    found: true,
  });
};

const buildDfsIterative = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  if (!source) {
    rec.push({ operation: 'Error', message: 'Add a vertex before running DFS.', stats: [], done: true, found: false });
    return;
  }
  const visited = new Set<string>();
  const stack: { node: string; via?: string }[] = [{ node: source }];
  rec.stack = [source];
  rec.push({ operation: 'Initialize', message: `Push ${source} onto the explicit stack.`, stats: [{ label: 'Stack', value: `[${source}]` }] });

  while (stack.length > 0) {
    const item = stack.pop()!;
    if (visited.has(item.node)) {
      rec.stack = stack.map((entry) => entry.node);
      rec.push({
        operation: 'Skip duplicate',
        message: `${item.node} was already visited. Discard this duplicate stack entry.`,
        stats: [{ label: 'Stack', value: stack.length ? `[${rec.stack.join(', ')}]` : '[]' }],
      });
      continue;
    }
    visited.add(item.node);
    rec.visited = [...visited];
    rec.current = item.node;
    if (item.via) rec.setEdge(item.via, 'tree');
    rec.setNode(item.node, 'active');
    rec.push({
      operation: 'Pop and visit',
      message: `Pop ${item.node}. Mark it visited and append it to the DFS order.`,
      stats: [{ label: 'Current', value: item.node }, { label: 'Stack', value: stack.length ? `[${stack.map((entry) => entry.node).join(', ')}]` : '[]' }],
    });

    const neighbors = sortedNeighbors(rec.graph, item.node).filter((neighbor) => !visited.has(neighbor.to));
    for (const neighbor of [...neighbors].reverse()) {
      rec.setEdge(neighbor.edgeId, 'candidate');
      rec.setNode(neighbor.to, 'candidate');
      stack.push({ node: neighbor.to, via: neighbor.edgeId });
      rec.stack = stack.map((entry) => entry.node);
      rec.push({
        operation: 'Push neighbor',
        message: `Push ${neighbor.to} for later. Reverse neighbor order ensures the smallest neighbor is popped first.`,
        stats: [{ label: 'Pushed', value: neighbor.to }, { label: 'Stack', value: `[${rec.stack.join(', ')}]` }],
      });
    }
    rec.setNode(item.node, 'visited');
  }

  rec.result = `DFS order: ${rec.visited.join(' → ')}`;
  rec.push({
    operation: 'Complete',
    message: `Iterative DFS finished. The explicit stack replaced the recursive call stack.`,
    stats: [{ label: 'Visited', value: rec.visited.length }, { label: 'Order', value: rec.visited.join(' → ') }],
    done: true,
    found: true,
  });
};

const buildComponents = (rec: GraphRecorder): void => {
  const visited = new Set<string>();
  const components: string[][] = [];
  rec.push({ operation: 'Initialize', message: 'Scan every vertex. Each unvisited vertex starts a new connected component.', stats: [{ label: 'Components', value: 0 }] });

  rec.graph.nodes.forEach((node) => {
    if (visited.has(node.id)) return;
    const component: string[] = [];
    const queue: string[] = [node.id];
    visited.add(node.id);
    rec.setNode(node.id, 'active');
    rec.push({
      operation: 'Start component',
      message: `${node.id} is unvisited, so it begins component ${components.length + 1}. Run BFS from it.`,
      stats: [{ label: 'Start', value: node.id }, { label: 'Component', value: components.length + 1 }],
    });
    while (queue.length > 0) {
      const current = queue.shift()!;
      component.push(current);
      rec.current = current;
      rec.setNode(current, 'active');
      rec.setNode(current, 'visited');
      for (const neighbor of sortedNeighbors(rec.graph, current)) {
        if (visited.has(neighbor.to)) continue;
        visited.add(neighbor.to);
        rec.setEdge(neighbor.edgeId, 'tree');
        rec.setNode(neighbor.to, 'visited');
        queue.push(neighbor.to);
        rec.push({
          operation: 'Discover',
          message: `${neighbor.to} is reachable from ${current}; add it to component ${components.length + 1}.`,
          stats: [{ label: 'Component', value: components.length + 1 }, { label: 'Members', value: [...component, ...queue].join(', ') }],
        });
      }
    }
    components.push(component);
    rec.components = components.map((item) => [...item]);
    rec.markComponent(component, components.length);
    rec.push({
      operation: 'Finish component',
      message: `Component ${components.length} is complete: {${component.join(', ')}}.`,
      stats: [{ label: 'Components', value: components.length }, { label: 'Size', value: component.length }],
    });
  });

  rec.result = `${components.length} connected component${components.length === 1 ? '' : 's'}`;
  rec.push({
    operation: 'Complete',
    message: `Scan finished. The graph has ${components.length} connected component(s).`,
    stats: [{ label: 'Components', value: components.length }, { label: 'Largest', value: Math.max(...components.map((item) => item.length)) }],
    done: true,
    found: true,
  });
};

const buildCycleUndirected = (rec: GraphRecorder): void => {
  const visited = new Set<string>();
  const parent = new Map<string, string | null>();
  const parentEdge = new Map<string, string | undefined>();
  const stack: string[] = [];
  let foundCycle = false;
  rec.push({ operation: 'Initialize', message: 'Run DFS while remembering each vertex parent. An edge to a visited vertex that is not the parent closes a cycle.', stats: [] });

  const visit = (current: string) => {
    visited.add(current);
    stack.push(current);
    rec.stack = [...stack];
    rec.visited = [...visited];
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Discover',
      message: `Enter ${current}. Parent: ${parent.get(current) ?? 'none'}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Parent', value: parent.get(current) ?? 'none' }, { label: 'Stack', value: `[${stack.join(', ')}]` }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (neighbor.edgeId === parentEdge.get(current)) continue;
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      if (!visited.has(neighbor.to)) {
        parent.set(neighbor.to, current);
        parentEdge.set(neighbor.to, neighbor.edgeId);
        rec.setEdge(neighbor.edgeId, 'tree');
        visit(neighbor.to);
      } else if (neighbor.to !== parent.get(current)) {
        foundCycle = true;
        rec.setEdge(neighbor.edgeId, 'rejected');
        rec.setNode(neighbor.to, 'rejected');
        rec.push({
          operation: 'Cycle detected',
          message: `Edge ${current} — ${neighbor.to} connects to an already visited vertex that is not the parent. This is a back edge, so a cycle exists.`,
          stats: [{ label: 'Back edge', value: `${current}—${neighbor.to}` }, { label: 'Cycle', value: 'yes' }],
          found: true,
        });
      }
    }
    stack.pop();
    rec.stack = [...stack];
    rec.setNode(current, 'visited');
    rec.push({
      operation: 'Backtrack',
      message: `Finish ${current} and backtrack.`,
      stats: [{ label: 'Stack', value: stack.length ? `[${stack.join(', ')}]` : '[]' }],
    });
  };

  rec.graph.nodes.forEach((node) => {
    if (!visited.has(node.id)) {
      parent.set(node.id, null);
      visit(node.id);
    }
  });
  rec.result = foundCycle ? 'Cycle detected' : 'No cycle — graph is a forest';
  rec.push({
    operation: 'Complete',
    message: foundCycle ? 'The undirected graph contains at least one cycle.' : 'No back edge was found. The undirected graph is acyclic.',
    stats: [{ label: 'Cycle', value: foundCycle ? 'yes' : 'no' }],
    done: true,
    found: foundCycle,
  });
};

const buildDirectedCycle = (rec: GraphRecorder): void => {
  const color = new Map<string, 0 | 1 | 2>(rec.graph.nodes.map((node) => [node.id, 0]));
  const stack: string[] = [];
  let foundCycle = false;
  rec.push({ operation: 'Initialize', message: 'Color every vertex white (unvisited). DFS paints active vertices gray and finished vertices black.', stats: [] });

  const visit = (current: string) => {
    color.set(current, 1);
    stack.push(current);
    rec.stack = [...stack];
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Discover',
      message: `Paint ${current} gray and push it onto the DFS stack.`,
      stats: [{ label: 'Current', value: current }, { label: 'Stack', value: `[${stack.join(', ')}]` }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      const state = color.get(neighbor.to) ?? 0;
      if (state === 1) {
        foundCycle = true;
        rec.setEdge(neighbor.edgeId, 'rejected');
        rec.setNode(neighbor.to, 'rejected');
        rec.push({
          operation: 'Cycle detected',
          message: `Edge ${current} → ${neighbor.to} points to a gray vertex on the current recursion stack. This is a back edge and proves a directed cycle.`,
          stats: [{ label: 'Back edge', value: `${current}→${neighbor.to}` }, { label: 'Cycle', value: 'yes' }],
          found: true,
        });
      } else if (state === 0) {
        rec.setEdge(neighbor.edgeId, 'tree');
        visit(neighbor.to);
      } else {
        rec.push({
          operation: 'Skip finished',
          message: `Edge ${current} → ${neighbor.to} points to a black (finished) vertex. It cannot close a cycle.`,
          stats: [{ label: 'Neighbor', value: neighbor.to }],
        });
      }
    }
    color.set(current, 2);
    stack.pop();
    rec.stack = [...stack];
    rec.setNode(current, 'visited');
    rec.push({
      operation: 'Finish',
      message: `Paint ${current} black. Its subtree is fully processed.`,
      stats: [{ label: 'Finished', value: current }, { label: 'Stack', value: stack.length ? `[${stack.join(', ')}]` : '[]' }],
    });
  };

  rec.graph.nodes.forEach((node) => {
    if ((color.get(node.id) ?? 0) === 0) visit(node.id);
  });
  rec.result = foundCycle ? 'Directed cycle detected' : 'No directed cycle — valid DAG';
  rec.push({
    operation: 'Complete',
    message: foundCycle ? 'The directed graph contains a cycle.' : 'Every DFS edge went to a finished vertex. The graph is a DAG.',
    stats: [{ label: 'Cycle', value: foundCycle ? 'yes' : 'no' }],
    done: true,
    found: foundCycle,
  });
};

const buildTopologicalKahn = (rec: GraphRecorder): void => {
  const indegree = new Map<string, number>(rec.graph.nodes.map((node) => [node.id, 0]));
  rec.graph.edges.forEach((edge) => indegree.set(edge.to, (indegree.get(edge.to) ?? 0) + 1));
  indegree.forEach((value, id) => {
    rec.indegree[id] = value;
    rec.nodeLabels[id] = String(value);
  });
  const queue = rec.graph.nodes.filter((node) => (indegree.get(node.id) ?? 0) === 0).map((node) => node.id);
  rec.queue = [...queue];
  const order: string[] = [];
  rec.push({
    operation: 'Initialize',
    message: 'Compute indegrees. Vertices with indegree 0 have no prerequisites and can be processed immediately.',
    stats: [{ label: 'Zero indegree', value: queue.join(', ') || 'none' }],
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    order.push(current);
    rec.order = [...order];
    rec.current = current;
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Process vertex',
      message: `Remove ${current} from the queue and append it to the topological order.`,
      stats: [{ label: 'Current', value: current }, { label: 'Order', value: order.join(' → ') }, { label: 'Queue', value: queue.length ? `[${queue.join(', ')}]` : '[]' }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (!rec.graph.directed && !rec.graph.edges.some((edge) => edge.id === neighbor.edgeId && edge.directed)) continue;
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'active');
      const nextIndegree = (indegree.get(neighbor.to) ?? 0) - 1;
      indegree.set(neighbor.to, nextIndegree);
      rec.indegree[neighbor.to] = nextIndegree;
      rec.nodeLabels[neighbor.to] = String(nextIndegree);
      rec.push({
        operation: 'Update indegree',
        message: `Remove edge ${current} → ${neighbor.to}. Its indegree drops to ${nextIndegree}.`,
        stats: [{ label: 'Vertex', value: neighbor.to }, { label: 'Indegree', value: nextIndegree }],
      });
      if (nextIndegree === 0) {
        queue.push(neighbor.to);
        rec.queue = [...queue];
        rec.setEdge(neighbor.edgeId, 'tree');
        rec.setNode(neighbor.to, 'candidate');
        rec.push({
          operation: 'Enqueue vertex',
          message: `${neighbor.to} now has indegree 0. Add it to the processing queue.`,
          stats: [{ label: 'Queue', value: `[${queue.join(', ')}]` }],
        });
      }
    }
    rec.setNode(current, 'visited');
  }

  if (order.length === rec.graph.nodes.length) {
    rec.result = order.join(' → ');
    rec.push({
      operation: 'Complete',
      message: `Kahn's algorithm produced a valid topological order: ${order.join(' → ')}.`,
      stats: [{ label: 'Order', value: order.join(' → ') }],
      done: true,
      found: true,
    });
  } else {
    rec.graph.nodes.forEach((node) => {
      if (!order.includes(node.id)) {
        rec.setNode(node.id, 'rejected');
        rec.nodeLabels[node.id] = 'cycle';
      }
    });
    rec.result = 'Cycle detected — no topological order';
    rec.push({
      operation: 'Cycle detected',
      message: `Only ${order.length} of ${rec.graph.nodes.length} vertices were processed. The remaining vertices are in a cycle, so no topological ordering exists.`,
      stats: [{ label: 'Processed', value: order.length }, { label: 'Cycle', value: 'yes' }],
      done: true,
      found: false,
    });
  }
};

const buildTopologicalDfs = (rec: GraphRecorder): void => {
  const color = new Map<string, 0 | 1 | 2>(rec.graph.nodes.map((node) => [node.id, 0]));
  const stack: string[] = [];
  const finishOrder: string[] = [];
  let time = 0;
  let hasCycle = false;
  rec.push({ operation: 'Initialize', message: 'DFS topological sort appends a vertex after all of its descendants finish. Reverse that postorder.', stats: [] });

  const visit = (current: string) => {
    color.set(current, 1);
    stack.push(current);
    rec.stack = [...stack];
    time += 1;
    rec.discovery[current] = time;
    rec.setNode(current, 'active');
    rec.nodeLabels[current] = `d${time}`;
    rec.push({
      operation: 'Discover',
      message: `Enter ${current} at time ${time}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Stack', value: `[${stack.join(', ')}]` }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      const state = color.get(neighbor.to) ?? 0;
      if (state === 1) {
        hasCycle = true;
        rec.setEdge(neighbor.edgeId, 'rejected');
        rec.setNode(neighbor.to, 'rejected');
        rec.push({
          operation: 'Cycle detected',
          message: `Edge ${current} → ${neighbor.to} reaches a gray vertex. Topological order is impossible until the cycle is removed.`,
          stats: [{ label: 'Cycle', value: `${current}→${neighbor.to}` }],
          found: false,
        });
      } else if (state === 0) {
        rec.setEdge(neighbor.edgeId, 'tree');
        visit(neighbor.to);
      }
    }
    color.set(current, 2);
    time += 1;
    rec.finish[current] = time;
    rec.nodeLabels[current] = `d${rec.discovery[current]}/f${time}`;
    stack.pop();
    rec.stack = [...stack];
    finishOrder.push(current);
    rec.setNode(current, 'visited');
    rec.push({
      operation: 'Postorder insert',
      message: `Finish ${current} and append it to the postorder list. It will appear before its ancestors in the reversed order.`,
      stats: [{ label: 'Postorder', value: finishOrder.join(' → ') }],
    });
  };

  rec.graph.nodes.forEach((node) => {
    if ((color.get(node.id) ?? 0) === 0) visit(node.id);
  });

  if (!hasCycle) {
    rec.order = [...finishOrder].reverse();
    rec.result = rec.order.join(' → ');
    rec.push({
      operation: 'Reverse postorder',
      message: `Reverse the postorder to obtain a topological order: ${rec.order.join(' → ')}.`,
      stats: [{ label: 'Order', value: rec.order.join(' → ') }],
      done: true,
      found: true,
    });
  } else {
    rec.result = 'Cycle detected — no topological order';
    rec.push({
      operation: 'Complete',
      message: 'A directed cycle was detected, so no valid topological order exists.',
      stats: [{ label: 'Cycle', value: 'yes' }],
      done: true,
      found: false,
    });
  }
};

const buildBipartite = (rec: GraphRecorder): void => {
  const color = new Map<string, 0 | 1 | 2>(rec.graph.nodes.map((node) => [node.id, 0]));
  let conflict = false;
  rec.push({ operation: 'Initialize', message: 'Color the graph with two colors. Every edge must connect opposite colors.', stats: [] });

  rec.graph.nodes.forEach((root) => {
    if (color.get(root.id) !== 0) return;
    color.set(root.id, 1);
    rec.nodeGroups[root.id] = 1;
    rec.setNode(root.id, 'active');
    rec.push({
      operation: 'Start component',
      message: `Start a new component at ${root.id}. Assign it color 1 (blue).`,
      stats: [{ label: 'Root', value: root.id }, { label: 'Color', value: 1 }],
    });
    const queue = [root.id];
    while (queue.length > 0 && !conflict) {
      const current = queue.shift()!;
      rec.current = current;
      rec.setNode(current, 'active');
      for (const neighbor of sortedNeighbors(rec.graph, current)) {
        rec.currentEdge = neighbor.edgeId;
        rec.setEdge(neighbor.edgeId, 'candidate');
        const currentColor = color.get(current) ?? 1;
        const expected = currentColor === 1 ? 2 : 1;
        const neighborColor = color.get(neighbor.to) ?? 0;
        if (neighborColor === 0) {
          color.set(neighbor.to, expected);
          rec.nodeGroups[neighbor.to] = expected;
          rec.setNode(neighbor.to, 'visited');
          rec.setEdge(neighbor.edgeId, 'tree');
          queue.push(neighbor.to);
          rec.push({
            operation: 'Color neighbor',
            message: `Color ${neighbor.to} with color ${expected}, opposite to ${current}.`,
            stats: [{ label: 'Vertex', value: neighbor.to }, { label: 'Color', value: expected }],
          });
        } else if (neighborColor === currentColor) {
          conflict = true;
          rec.setEdge(neighbor.edgeId, 'rejected');
          rec.setNode(neighbor.to, 'rejected');
          rec.push({
            operation: 'Conflict',
            message: `Edge ${current} — ${neighbor.to} joins two vertices with the same color. The graph is not bipartite.`,
            stats: [{ label: 'Conflict edge', value: `${current}—${neighbor.to}` }, { label: 'Bipartite', value: 'no' }],
            found: false,
          });
        } else {
          rec.setEdge(neighbor.edgeId, 'normal');
          rec.push({
            operation: 'Check edge',
            message: `Edge ${current} — ${neighbor.to} connects opposite colors. This edge is valid.`,
            stats: [{ label: 'Colors', value: `${currentColor} ↔ ${neighborColor}` }],
          });
        }
      }
      rec.setNode(current, 'visited');
    }
  });

  rec.result = conflict ? 'Not bipartite' : 'Bipartite graph';
  rec.push({
    operation: 'Complete',
    message: conflict ? 'A same-color edge was found, so the graph cannot be split into two independent sets.' : 'All edges connect opposite colors. The graph is bipartite.',
    stats: [{ label: 'Bipartite', value: conflict ? 'no' : 'yes' }],
    done: true,
    found: !conflict,
  });
};

const buildDsu = (rec: GraphRecorder): void => {
  const dsu = initialDsu(rec.graph);
  rec.dsu = dsu;
  const roots = () => new Set(rec.graph.nodes.map((node) => findRoot(dsu.parent, node.id))).size;
  const labelParents = () => {
    rec.graph.nodes.forEach((node) => {
      rec.nodeLabels[node.id] = dsu.parent[node.id] === node.id ? 'root' : dsu.parent[node.id];
      rec.nodeGroups[node.id] = dsu.parent[node.id] === node.id ? 1 : 2;
    });
  };
  labelParents();
  rec.push({
    operation: 'Initialize',
    message: 'Each vertex starts in its own set: parent[v] = v. The disjoint-set forest initially has one tree per vertex.',
    stats: [{ label: 'Sets', value: rec.graph.nodes.length }],
  });

  rec.graph.edges.forEach((edge) => {
    rec.currentEdge = edge.id;
    rec.setEdge(edge.id, 'candidate');
    rec.setNode(edge.from, 'candidate');
    rec.setNode(edge.to, 'candidate');
    rec.push({
      operation: 'Find roots',
      message: `Consider ${edge.from} — ${edge.to}. Find the representative of each endpoint using path compression.`,
      stats: [{ label: 'From root', value: findRoot(dsu.parent, edge.from) }, { label: 'To root', value: findRoot(dsu.parent, edge.to) }],
    });
    const merged = unionRoots(dsu.parent, dsu.rank, dsu.size, edge.from, edge.to);
    labelParents();
    if (merged) {
      rec.setEdge(edge.id, 'tree');
      rec.push({
        operation: 'Union',
        message: `Different roots: merge the smaller tree under the larger one using union by rank. The sets now share a representative.`,
        stats: [{ label: 'Sets', value: roots() }, { label: 'Parent', value: `${edge.from}→${dsu.parent[edge.from]}, ${edge.to}→${dsu.parent[edge.to]}` }],
      });
    } else {
      rec.setEdge(edge.id, 'rejected');
      rec.push({
        operation: 'Already connected',
        message: `${edge.from} and ${edge.to} already share a root. No union is needed.`,
        stats: [{ label: 'Sets', value: roots() }],
      });
    }
  });

  rec.result = `${roots()} disjoint set${roots() === 1 ? '' : 's'}`;
  rec.push({
    operation: 'Complete',
    message: `Union-find finished. Path compression and union by rank keep the forest shallow. ${rec.result}.`,
    stats: [{ label: 'Sets', value: roots() }],
    done: true,
    found: true,
  });
};

const buildShortestUnweighted = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  const destination = destinationOf(rec.graph, meta, options);
  const visited = new Set<string>([source]);
  const queue = [source];
  rec.distances[source] = 0;
  rec.parents[source] = null;
  syncDistanceLabels(rec);
  rec.push({
    operation: 'Initialize',
    message: `BFS from ${source}. In an unweighted graph, the first time a vertex is reached is its shortest distance.`,
    stats: [{ label: 'Source', value: source }, { label: 'Destination', value: destination }],
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    rec.current = current;
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Dequeue',
      message: `Process ${current} at distance ${rec.distances[current]}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Distance', value: rec.distances[current] }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (visited.has(neighbor.to)) continue;
      visited.add(neighbor.to);
      rec.distances[neighbor.to] = Number(rec.distances[current]) + 1;
      rec.parents[neighbor.to] = current;
      queue.push(neighbor.to);
      syncDistanceLabels(rec);
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'tree');
      rec.setNode(neighbor.to, 'visited');
      rec.push({
        operation: 'Relax edge',
        message: `Discover ${neighbor.to} from ${current}. Set distance ${rec.distances[neighbor.to]} and parent ${current}.`,
        stats: [{ label: 'Vertex', value: neighbor.to }, { label: 'Distance', value: rec.distances[neighbor.to] }],
      });
    }
    rec.setNode(current, 'visited');
  }

  const path = pathFromParents(rec.parents, destination);
  const reachable = rec.distances[destination] !== INF;
  if (reachable) {
    highlightPath(rec, path);
    rec.result = `${path.join(' → ')} · ${rec.distances[destination]} edges`;
    rec.push({
      operation: 'Reconstruct path',
      message: `Follow parent pointers from ${destination} back to ${source}: ${path.join(' → ')}. This is a shortest path with ${rec.distances[destination]} edges.`,
      stats: [{ label: 'Path', value: path.join(' → ') }, { label: 'Distance', value: rec.distances[destination] }],
      done: true,
      found: true,
    });
  } else {
    rec.result = 'No path';
    rec.push({
      operation: 'Unreachable',
      message: `${destination} is not reachable from ${source}. No path exists.`,
      stats: [{ label: 'Reachable', value: 'no' }],
      done: true,
      found: false,
    });
  }
};

const buildDijkstra = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  const destination = destinationOf(rec.graph, meta, options);
  rec.distances = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, node.id === source ? 0 : INF]));
  rec.parents = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, null]));
  syncDistanceLabels(rec);
  const finalized = new Set<string>();
  const pq: string[] = [source];
  rec.queue = [...pq];
  rec.push({
    operation: 'Initialize',
    message: `Set distance[${source}] = 0 and every other distance to infinity. The priority queue starts with the source.`,
    stats: [{ label: 'Source', value: source }, { label: 'Queue', value: `[${source}]` }],
  });

  while (pq.length > 0) {
    pq.sort((a, b) => Number(rec.distances[a]) - Number(rec.distances[b]) || a.localeCompare(b));
    const current = pq.shift()!;
    if (finalized.has(current)) continue;
    finalized.add(current);
    rec.current = current;
    rec.queue = [...pq];
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Extract minimum',
      message: `Extract ${current}, the unsettled vertex with the smallest distance (${rec.distances[current]}). Its distance is now final.`,
      stats: [{ label: 'Current', value: current }, { label: 'Distance', value: rec.distances[current] }, { label: 'Queue', value: pq.length ? `[${pq.join(', ')}]` : '[]' }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (finalized.has(neighbor.to)) continue;
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'candidate');
      const candidate = Number(rec.distances[current]) + neighbor.weight;
      const known = rec.distances[neighbor.to] === INF ? Number.POSITIVE_INFINITY : Number(rec.distances[neighbor.to]);
      if (candidate < known) {
        rec.distances[neighbor.to] = candidate;
        rec.parents[neighbor.to] = current;
        syncDistanceLabels(rec);
        rec.setEdge(neighbor.edgeId, 'tree');
        rec.setNode(neighbor.to, 'candidate');
        if (!pq.includes(neighbor.to)) pq.push(neighbor.to);
        rec.queue = [...pq];
        rec.push({
          operation: 'Relax edge',
          message: `Relax ${current} → ${neighbor.to}: ${rec.distances[current]} + ${neighbor.weight} = ${candidate} is better than ${known === Number.POSITIVE_INFINITY ? '∞' : known}. Update distance and parent.`,
          stats: [{ label: 'Edge', value: `${current}→${neighbor.to}` }, { label: 'New distance', value: candidate }, { label: 'Queue', value: `[${pq.join(', ')}]` }],
        });
      } else {
        rec.push({
          operation: 'Keep old distance',
          message: `Candidate ${candidate} through ${current} is not better than ${known === Number.POSITIVE_INFINITY ? '∞' : known}. Keep the existing distance.`,
          stats: [{ label: 'Edge', value: `${current}→${neighbor.to}` }, { label: 'Candidate', value: candidate }],
        });
        rec.setEdge(neighbor.edgeId, 'normal');
      }
    }
    rec.setNode(current, 'visited');
  }

  const path = pathFromParents(rec.parents, destination);
  if (rec.distances[destination] !== INF) {
    highlightPath(rec, path);
    rec.result = `${path.join(' → ')} · weight ${rec.distances[destination]}`;
    rec.push({
      operation: 'Reconstruct path',
      message: `Shortest path to ${destination}: ${path.join(' → ')} with weight ${rec.distances[destination]}.`,
      stats: [{ label: 'Path', value: path.join(' → ') }, { label: 'Distance', value: rec.distances[destination] }],
      done: true,
      found: true,
    });
  } else {
    rec.result = 'No path';
    rec.push({
      operation: 'Unreachable',
      message: `${destination} is unreachable from ${source}.`,
      stats: [{ label: 'Reachable', value: 'no' }],
      done: true,
      found: false,
    });
  }
};

const buildBellmanFord = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  const destination = destinationOf(rec.graph, meta, options);
  rec.distances = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, node.id === source ? 0 : INF]));
  rec.parents = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, null]));
  syncDistanceLabels(rec);
  rec.push({
    operation: 'Initialize',
    message: `Set distance[${source}] = 0. Bellman-Ford relaxes every edge V−1 times, so it can handle negative weights.`,
    stats: [{ label: 'Source', value: source }, { label: 'Vertices', value: rec.graph.nodes.length }],
  });

  const passes = Math.max(0, rec.graph.nodes.length - 1);
  for (let pass = 1; pass <= passes; pass += 1) {
    rec.push({
      operation: `Pass ${pass}`,
      message: `Relax every edge in pass ${pass}. Paths using at most ${pass} edge(s) become final.`,
      stats: [{ label: 'Pass', value: `${pass}/${passes}` }],
    });
    rec.graph.edges.forEach((edge) => {
      if (rec.distances[edge.from] === INF) return;
      rec.currentEdge = edge.id;
      rec.setEdge(edge.id, 'candidate');
      rec.setNode(edge.from, 'candidate');
      rec.setNode(edge.to, 'candidate');
      const candidate = Number(rec.distances[edge.from]) + (edge.weight ?? 1);
      const known = rec.distances[edge.to] === INF ? Number.POSITIVE_INFINITY : Number(rec.distances[edge.to]);
      rec.push({
        operation: 'Relax edge',
        message: `Check ${edge.from} → ${edge.to}: ${rec.distances[edge.from]} + ${edge.weight ?? 1} = ${candidate} versus ${known === Number.POSITIVE_INFINITY ? '∞' : known}.`,
        stats: [{ label: 'Pass', value: pass }, { label: 'Edge', value: `${edge.from}→${edge.to}` }, { label: 'Candidate', value: candidate }],
      });
      if (candidate < known) {
        rec.distances[edge.to] = candidate;
        rec.parents[edge.to] = edge.from;
        syncDistanceLabels(rec);
        rec.setEdge(edge.id, 'tree');
        rec.push({
          operation: 'Update distance',
          message: `Shorter path found. Update distance[${edge.to}] to ${candidate} and parent to ${edge.from}.`,
          stats: [{ label: 'Vertex', value: edge.to }, { label: 'Distance', value: candidate }],
        });
      } else {
        rec.setEdge(edge.id, 'normal');
      }
    });
  }

  let negativeCycle = false;
  rec.graph.edges.forEach((edge) => {
    if (rec.distances[edge.from] === INF) return;
    const candidate = Number(rec.distances[edge.from]) + (edge.weight ?? 1);
    const known = rec.distances[edge.to] === INF ? Number.POSITIVE_INFINITY : Number(rec.distances[edge.to]);
    if (candidate < known) {
      negativeCycle = true;
      rec.setEdge(edge.id, 'rejected');
      rec.setNode(edge.from, 'rejected');
      rec.setNode(edge.to, 'rejected');
      rec.push({
        operation: 'Negative cycle',
        message: `Edge ${edge.from} → ${edge.to} can still relax after V−1 passes. A reachable negative-weight cycle exists.`,
        stats: [{ label: 'Negative cycle', value: 'yes' }],
        found: false,
      });
    }
  });

  if (negativeCycle) {
    rec.result = 'Negative-weight cycle detected';
    rec.push({
      operation: 'Complete',
      message: 'Distances are not well-defined because a reachable negative cycle keeps decreasing the path cost.',
      stats: [{ label: 'Negative cycle', value: 'yes' }],
      done: true,
      found: false,
    });
    return;
  }

  const path = pathFromParents(rec.parents, destination);
  if (rec.distances[destination] !== INF) {
    highlightPath(rec, path);
    rec.result = `${path.join(' → ')} · weight ${rec.distances[destination]}`;
    rec.push({
      operation: 'Reconstruct path',
      message: `Shortest path to ${destination}: ${path.join(' → ')} with total weight ${rec.distances[destination]}.`,
      stats: [{ label: 'Path', value: path.join(' → ') }, { label: 'Distance', value: rec.distances[destination] }],
      done: true,
      found: true,
    });
  } else {
    rec.result = 'No path';
    rec.push({
      operation: 'Unreachable',
      message: `${destination} is unreachable from ${source}.`,
      stats: [{ label: 'Reachable', value: 'no' }],
      done: true,
      found: false,
    });
  }
};

const displayMatrix = (matrix: number[][]): (number | string)[][] =>
  matrix.map((row) => row.map((value) => (Number.isFinite(value) ? value : INF)));

const buildFloydWarshall = (rec: GraphRecorder): void => {
  const ids = rec.graph.nodes.map((node) => node.id);
  const index = new Map(ids.map((id, i) => [id, i]));
  const dist: number[][] = Array.from({ length: ids.length }, (_, i) =>
    Array.from({ length: ids.length }, (_, j) => (i === j ? 0 : Number.POSITIVE_INFINITY)),
  );
  rec.graph.edges.forEach((edge) => {
    const from = index.get(edge.from);
    const to = index.get(edge.to);
    if (from === undefined || to === undefined) return;
    dist[from][to] = Math.min(dist[from][to], edge.weight ?? 1);
    if (!rec.graph.directed && !edge.directed) dist[to][from] = Math.min(dist[to][from], edge.weight ?? 1);
  });
  rec.matrix = displayMatrix(dist);
  rec.matrixHeaders = matrixHeaders(rec.graph);
  rec.push({
    operation: 'Initialize',
    message: 'Initialize the distance matrix with direct edge weights. Diagonal entries are 0 and missing edges are infinity.',
    stats: [{ label: 'Vertices', value: ids.length }],
  });

  for (let k = 0; k < ids.length; k += 1) {
    rec.current = ids[k];
    rec.setNode(ids[k], 'active');
    rec.push({
      operation: `Intermediate ${ids[k]}`,
      message: `Use ${ids[k]} as the intermediate vertex. Every pair (i, j) is checked against the path i → ${ids[k]} → j.`,
      stats: [{ label: 'k', value: ids[k] }],
    });
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = 0; j < ids.length; j += 1) {
        if (i === j || i === k || j === k) continue;
        if (!Number.isFinite(dist[i][k]) || !Number.isFinite(dist[k][j])) continue;
        const candidate = dist[i][k] + dist[k][j];
        rec.setNode(ids[i], 'candidate');
        rec.setNode(ids[j], 'candidate');
        const edgeId = edgeBetween(rec.graph, ids[i], ids[j]);
        if (edgeId) rec.setEdge(edgeId, 'candidate');
        rec.push({
          operation: 'Compare pair',
          message: `Compare direct ${ids[i]} → ${ids[j]} (${Number.isFinite(dist[i][j]) ? dist[i][j] : '∞'}) with ${ids[i]} → ${ids[k]} → ${ids[j]} = ${candidate}.`,
          stats: [{ label: 'i', value: ids[i] }, { label: 'j', value: ids[j] }, { label: 'Candidate', value: candidate }],
        });
        if (candidate < dist[i][j]) {
          dist[i][j] = candidate;
          rec.matrix = displayMatrix(dist);
          rec.push({
            operation: 'Update matrix',
            message: `The path through ${ids[k]} is shorter. Set dist[${ids[i]}][${ids[j]}] = ${candidate}.`,
            stats: [{ label: 'Updated', value: `${ids[i]}→${ids[j]}` }, { label: 'Distance', value: candidate }],
          });
        }
        rec.setNode(ids[i], 'visited');
        rec.setNode(ids[j], 'visited');
        if (edgeId) rec.setEdge(edgeId, 'normal');
      }
    }
    rec.setNode(ids[k], 'visited');
  }

  rec.result = 'All-pairs shortest paths computed';
  rec.push({
    operation: 'Complete',
    message: 'The matrix now contains the shortest distance between every pair of vertices.',
    stats: [{ label: 'Matrix', value: `${ids.length}×${ids.length}` }],
    done: true,
    found: true,
  });
};

const topologicalOrder = (graph: GraphData): { order: string[]; cycle: boolean } => {
  const indegree = new Map(graph.nodes.map((node) => [node.id, 0]));
  graph.edges.forEach((edge) => indegree.set(edge.to, (indegree.get(edge.to) ?? 0) + 1));
  const queue = graph.nodes.filter((node) => (indegree.get(node.id) ?? 0) === 0).map((node) => node.id);
  const order: string[] = [];
  while (queue.length > 0) {
    const current = queue.shift()!;
    order.push(current);
    for (const neighbor of sortedNeighbors(graph, current)) {
      const next = (indegree.get(neighbor.to) ?? 0) - 1;
      indegree.set(neighbor.to, next);
      if (next === 0) queue.push(neighbor.to);
    }
  }
  return { order, cycle: order.length !== graph.nodes.length };
};

const buildDagShortest = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  const destination = destinationOf(rec.graph, meta, options);
  const { order, cycle } = topologicalOrder(rec.graph);
  if (cycle) {
    rec.push({
      operation: 'Cycle detected',
      message: 'A DAG shortest path requires a directed acyclic graph. Remove the cycle and try again.',
      stats: [{ label: 'DAG', value: 'no' }],
      done: true,
      found: false,
    });
    return;
  }
  rec.order = [...order];
  rec.distances = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, node.id === source ? 0 : INF]));
  rec.parents = Object.fromEntries(rec.graph.nodes.map((node) => [node.id, null]));
  syncDistanceLabels(rec);
  rec.push({
    operation: 'Topological order',
    message: `Process vertices in topological order: ${order.join(' → ')}. Every incoming edge to a vertex is settled before it is processed.`,
    stats: [{ label: 'Order', value: order.join(' → ') }, { label: 'Source', value: source }],
  });

  order.forEach((current) => {
    rec.current = current;
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Process vertex',
      message: `Process ${current} with distance ${rec.distances[current]}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Distance', value: rec.distances[current] }],
    });
    if (rec.distances[current] !== INF) {
      for (const neighbor of sortedNeighbors(rec.graph, current)) {
        rec.currentEdge = neighbor.edgeId;
        rec.setEdge(neighbor.edgeId, 'candidate');
        const candidate = Number(rec.distances[current]) + neighbor.weight;
        const known = rec.distances[neighbor.to] === INF ? Number.POSITIVE_INFINITY : Number(rec.distances[neighbor.to]);
        if (candidate < known) {
          rec.distances[neighbor.to] = candidate;
          rec.parents[neighbor.to] = current;
          syncDistanceLabels(rec);
          rec.setEdge(neighbor.edgeId, 'tree');
          rec.setNode(neighbor.to, 'candidate');
          rec.push({
            operation: 'Relax edge',
            message: `Relax ${current} → ${neighbor.to}: distance becomes ${candidate}.`,
            stats: [{ label: 'Vertex', value: neighbor.to }, { label: 'Distance', value: candidate }],
          });
        } else {
          rec.setEdge(neighbor.edgeId, 'normal');
        }
      }
    }
    rec.setNode(current, 'visited');
  });

  const path = pathFromParents(rec.parents, destination);
  if (rec.distances[destination] !== INF) {
    highlightPath(rec, path);
    rec.result = `${path.join(' → ')} · weight ${rec.distances[destination]}`;
    rec.push({
      operation: 'Reconstruct path',
      message: `Shortest path to ${destination}: ${path.join(' → ')} with total weight ${rec.distances[destination]}.`,
      stats: [{ label: 'Path', value: path.join(' → ') }, { label: 'Distance', value: rec.distances[destination] }],
      done: true,
      found: true,
    });
  } else {
    rec.result = 'No path';
    rec.push({
      operation: 'Unreachable',
      message: `${destination} is unreachable from ${source}.`,
      stats: [{ label: 'Reachable', value: 'no' }],
      done: true,
      found: false,
    });
  }
};

const buildPrim = (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta): void => {
  const source = sourceOf(rec.graph, meta, options);
  const inMst = new Set<string>([source]);
  let mstWeight = 0;
  rec.distances[source] = 0;
  syncDistanceLabels(rec);
  rec.setNode(source, 'active');
  rec.push({
    operation: 'Initialize',
    message: `Start Prim's algorithm at ${source}. The MST begins with one vertex and grows by the cheapest crossing edge.`,
    stats: [{ label: 'Start', value: source }, { label: 'MST weight', value: 0 }],
  });

  while (inMst.size < rec.graph.nodes.length) {
    const candidates = rec.graph.edges
      .filter((edge) => inMst.has(edge.from) !== inMst.has(edge.to))
      .sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1) || a.from.localeCompare(b.from));
    if (candidates.length === 0) break;
    const edge = candidates[0];
    const from = inMst.has(edge.from) ? edge.from : edge.to;
    const to = from === edge.from ? edge.to : edge.from;
    rec.currentEdge = edge.id;
    rec.setEdge(edge.id, 'candidate');
    rec.setNode(to, 'candidate');
    rec.push({
      operation: 'Choose minimum edge',
      message: `The cheapest edge crossing the cut is ${from} — ${to} with weight ${edge.weight ?? 1}.`,
      stats: [{ label: 'Edge', value: `${from}—${to}` }, { label: 'Weight', value: edge.weight ?? 1 }, { label: 'MST weight', value: mstWeight }],
    });
    inMst.add(to);
    mstWeight += edge.weight ?? 1;
    rec.mstWeight = mstWeight;
    rec.distances[to] = edge.weight ?? 1;
    syncDistanceLabels(rec);
    rec.setEdge(edge.id, 'tree');
    rec.setNode(to, 'visited');
    rec.push({
      operation: 'Expand MST',
      message: `Add ${to} to the MST through ${from}. The tree now contains ${inMst.size} vertices.`,
      stats: [{ label: 'MST vertices', value: inMst.size }, { label: 'MST weight', value: mstWeight }],
    });
  }

  const complete = inMst.size === rec.graph.nodes.length;
  rec.result = complete ? `MST weight ${mstWeight}` : `Minimum spanning forest · weight ${mstWeight}`;
  rec.push({
    operation: 'Complete',
    message: complete ? `Prim's algorithm built a spanning tree with total weight ${mstWeight}.` : `The graph is disconnected. Prim produced a spanning forest with weight ${mstWeight}.`,
    stats: [{ label: 'Vertices', value: inMst.size }, { label: 'MST weight', value: mstWeight }],
    done: true,
    found: true,
  });
};

const buildBridges = (rec: GraphRecorder): void => {
  const discovery = new Map<string, number>();
  const low = new Map<string, number>();
  const parentEdge = new Map<string, string | undefined>();
  const bridges: string[] = [];
  const articulation = new Set<string>();
  let time = 0;
  rec.push({ operation: 'Initialize', message: 'DFS computes discovery time and low-link values. A bridge is a tree edge whose subtree cannot reach an ancestor.', stats: [] });

  const visit = (current: string, parent: string | null) => {
    time += 1;
    discovery.set(current, time);
    low.set(current, time);
    rec.discovery[current] = time;
    rec.low[current] = time;
    rec.nodeLabels[current] = `d${time}/low${time}`;
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Discover',
      message: `Enter ${current}: discovery = low = ${time}.`,
      stats: [{ label: 'Current', value: current }, { label: 'Discovery', value: time }, { label: 'Low', value: time }],
    });
    let children = 0;
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      if (neighbor.edgeId === parentEdge.get(current)) continue;
      rec.currentEdge = neighbor.edgeId;
      if (!discovery.has(neighbor.to)) {
        children += 1;
        parentEdge.set(neighbor.to, neighbor.edgeId);
        rec.setEdge(neighbor.edgeId, 'tree');
        visit(neighbor.to, current);
        low.set(current, Math.min(low.get(current) ?? time, low.get(neighbor.to) ?? time));
        rec.low[current] = low.get(current)!;
        rec.nodeLabels[current] = `d${discovery.get(current)}/low${low.get(current)}`;
        if ((low.get(neighbor.to) ?? 0) > (discovery.get(current) ?? 0)) {
          bridges.push(neighbor.edgeId);
          rec.setEdge(neighbor.edgeId, 'candidate');
          rec.push({
            operation: 'Bridge found',
            message: `low[${neighbor.to}] = ${low.get(neighbor.to)} > discovery[${current}] = ${discovery.get(current)}. Removing ${current} — ${neighbor.to} disconnects the graph, so it is a bridge.`,
            stats: [{ label: 'Bridge', value: `${current}—${neighbor.to}` }, { label: 'Bridges', value: bridges.length }],
          });
        }
        if (parent !== null && (low.get(neighbor.to) ?? 0) >= (discovery.get(current) ?? 0)) {
          articulation.add(current);
          rec.setNode(current, 'candidate');
          rec.push({
            operation: 'Articulation point',
            message: `low[${neighbor.to}] ≥ discovery[${current}], so removing ${current} separates ${neighbor.to}'s subtree. ${current} is an articulation point.`,
            stats: [{ label: 'Articulation', value: current }],
          });
        }
      } else if (neighbor.to !== parent) {
        low.set(current, Math.min(low.get(current) ?? time, discovery.get(neighbor.to) ?? time));
        rec.low[current] = low.get(current)!;
        rec.nodeLabels[current] = `d${discovery.get(current)}/low${low.get(current)}`;
        rec.setEdge(neighbor.edgeId, 'candidate');
        rec.push({
          operation: 'Back edge',
          message: `Edge ${current} — ${neighbor.to} reaches an ancestor. Update low[${current}] to ${low.get(current)}.`,
          stats: [{ label: 'Low', value: low.get(current) ?? 0 }],
        });
        rec.setEdge(neighbor.edgeId, 'normal');
      }
    }
    if (parent === null && children > 1) articulation.add(current);
    rec.setNode(current, articulation.has(current) ? 'candidate' : 'visited');
    rec.push({
      operation: 'Finish',
      message: `Finish ${current}. low = ${low.get(current)}.`,
      stats: [{ label: 'Low', value: low.get(current) ?? 0 }, { label: 'Bridges', value: bridges.length }],
    });
  };

  rec.graph.nodes.forEach((node) => {
    if (!discovery.has(node.id)) visit(node.id, null);
  });
  rec.result = `${bridges.length} bridge(s), ${articulation.size} articulation point(s)`;
  rec.push({
    operation: 'Complete',
    message: `Critical connections: ${bridges.length} bridge(s). Articulation points: ${articulation.size ? [...articulation].join(', ') : 'none'}.`,
    stats: [{ label: 'Bridges', value: bridges.length }, { label: 'Articulation points', value: articulation.size }],
    done: true,
    found: bridges.length > 0 || articulation.size > 0,
  });
};

const buildKosaraju = (rec: GraphRecorder): void => {
  const visited = new Set<string>();
  const order: string[] = [];
  const reverse = new Map<string, string[]>(rec.graph.nodes.map((node) => [node.id, []]));
  rec.graph.edges.forEach((edge) => reverse.get(edge.to)?.push(edge.from));
  rec.push({
    operation: 'First pass',
    message: 'Run DFS on the original graph and record finishing order. The last vertex to finish is a source in the reversed graph.',
    stats: [{ label: 'Vertices', value: rec.graph.nodes.length }],
  });

  const firstDfs = (current: string) => {
    visited.add(current);
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Discover',
      message: `First DFS enters ${current}.`,
      stats: [{ label: 'Current', value: current }],
    });
    for (const neighbor of sortedNeighbors(rec.graph, current)) {
      rec.currentEdge = neighbor.edgeId;
      rec.setEdge(neighbor.edgeId, 'tree');
      if (!visited.has(neighbor.to)) firstDfs(neighbor.to);
    }
    visited.add(current);
    order.push(current);
    rec.setNode(current, 'visited');
    rec.push({
      operation: 'Finish',
      message: `Finish ${current}; append it to the finishing order.`,
      stats: [{ label: 'Finish order', value: order.join(' → ') }],
    });
  };

  rec.graph.nodes.forEach((node) => {
    if (!visited.has(node.id)) firstDfs(node.id);
  });

  const assigned = new Set<string>();
  const components: string[][] = [];
  const secondDfs = (current: string, component: string[]) => {
    assigned.add(current);
    component.push(current);
    rec.setNode(current, 'active');
    rec.push({
      operation: 'Second pass',
      message: `DFS on the reversed graph reaches ${current}. Add it to the current SCC.`,
      stats: [{ label: 'Current', value: current }, { label: 'SCC', value: component.join(', ') }],
    });
    for (const next of reverse.get(current) ?? []) {
      if (!assigned.has(next)) secondDfs(next, component);
    }
    rec.setNode(current, 'visited');
  };

  [...order].reverse().forEach((id) => {
    if (assigned.has(id)) return;
    const component: string[] = [];
    rec.push({
      operation: 'Start SCC',
      message: `Start a new strongly connected component at ${id} using the reversed graph.`,
      stats: [{ label: 'Start', value: id }, { label: 'Components', value: components.length + 1 }],
    });
    secondDfs(id, component);
    components.push(component);
    rec.components = components.map((item) => [...item]);
    rec.markComponent(component, components.length);
    rec.push({
      operation: 'Finish SCC',
      message: `SCC ${components.length}: {${component.join(', ')}}.`,
      stats: [{ label: 'Component', value: components.length }, { label: 'Size', value: component.length }],
    });
  });

  rec.result = `${components.length} strongly connected component${components.length === 1 ? '' : 's'}`;
  rec.push({
    operation: 'Complete',
    message: `Kosaraju finished. The graph has ${components.length} strongly connected component(s).`,
    stats: [{ label: 'SCCs', value: components.length }],
    done: true,
    found: true,
  });
};

const buildIntro = (rec: GraphRecorder): void => {
  const ids = rec.graph.nodes.map((node) => node.id);
  rec.push({ operation: 'A graph', message: 'A graph is a set of vertices connected by edges. Unlike a tree, a graph can have cycles and multiple paths.', stats: [{ label: 'Vertices', value: ids.length }, { label: 'Edges', value: rec.graph.edges.length }] });
  if (ids.length === 0) return;
  const first = ids[0];
  rec.setNode(first, 'active');
  rec.push({ operation: 'Vertex', message: `${first} is a vertex (node). Vertices represent entities such as cities, people, or web pages.`, stats: [{ label: 'Vertex', value: first }] });
  const edge = rec.graph.edges[0];
  if (edge) {
    rec.setEdge(edge.id, 'candidate');
    rec.setNode(edge.from, 'active');
    rec.setNode(edge.to, 'candidate');
    rec.push({ operation: 'Edge', message: `The connection ${edge.from} — ${edge.to} is an edge. Edges represent relationships or transitions.`, stats: [{ label: 'Edge', value: `${edge.from}—${edge.to}` }] });
  }
  rec.graph.nodes.forEach((node) => rec.setNode(node.id, 'visited'));
  rec.graph.edges.forEach((item) => rec.setEdge(item.id, 'tree'));
  rec.result = `${ids.length} vertices, ${rec.graph.edges.length} edges`;
  rec.push({ operation: 'Graph', message: 'Vertices plus edges form a network. The same structure can model social networks, maps, dependencies, and more.', stats: [{ label: 'Vertices', value: ids.length }, { label: 'Edges', value: rec.graph.edges.length }], done: true, found: true });
};

const buildTerminology = (rec: GraphRecorder): void => {
  const ids = rec.graph.nodes.map((node) => node.id);
  ids.forEach((id) => {
    const degree = rec.graph.edges.filter((edge) => edge.from === id || edge.to === id).length;
    rec.nodeLabels[id] = `deg ${degree}`;
  });
  rec.push({ operation: 'Degree', message: 'The degree of a vertex is the number of edges incident to it. Labels show each degree.', stats: [{ label: 'Vertices', value: ids.length }] });
  if (ids.length >= 2) {
    const edge = rec.graph.edges[0];
    if (edge) {
      rec.setEdge(edge.id, 'candidate');
      rec.setNode(edge.from, 'active');
      rec.setNode(edge.to, 'active');
      rec.push({ operation: 'Adjacent', message: `${edge.from} and ${edge.to} are adjacent because an edge directly connects them.`, stats: [{ label: 'Adjacent', value: `${edge.from}, ${edge.to}` }] });
    }
  }
  const path = ids.slice(0, Math.min(4, ids.length));
  for (let i = 0; i < path.length - 1; i += 1) {
    const edgeId = edgeBetween(rec.graph, path[i], path[i + 1]);
    if (edgeId) rec.setEdge(edgeId, 'tree');
    rec.setNode(path[i], 'visited');
  }
  if (path.length) rec.setNode(path[path.length - 1], 'visited');
  rec.push({ operation: 'Path', message: `A path is a sequence of adjacent vertices. Example: ${path.join(' → ')}.`, stats: [{ label: 'Path', value: path.join(' → ') }] });
  if (rec.graph.edges.length > 0) {
    const cycleEdge = rec.graph.edges[rec.graph.edges.length - 1];
    rec.setEdge(cycleEdge.id, 'rejected');
    rec.setNode(cycleEdge.from, 'candidate');
    rec.setNode(cycleEdge.to, 'candidate');
    rec.push({ operation: 'Cycle', message: 'A cycle is a path that starts and ends at the same vertex. Highlighted edges show a cycle-related connection.', stats: [{ label: 'Cycle', value: 'possible' }], found: true });
  }
  rec.result = 'Degree, adjacency, paths, and cycles';
  rec.push({ operation: 'Complete', message: 'These terms describe graph structure: degree, adjacency, paths, cycles, connectivity, self-loops, and parallel edges.', stats: [], done: true, found: true });
};

const buildTypes = (rec: GraphRecorder): void => {
  rec.push({ operation: 'Directed graph', message: 'Arrows show direction. An edge A → B does not imply B → A.', stats: [{ label: 'Directed', value: rec.graph.directed ? 'yes' : 'no' }] });
  rec.graph.edges.forEach((edge) => rec.setEdge(edge.id, 'tree'));
  rec.graph.nodes.forEach((node) => rec.setNode(node.id, 'visited'));
  rec.push({ operation: 'Weighted graph', message: 'Edge labels show weights such as distance, cost, or time. Weighted graphs are used by shortest-path and MST algorithms.', stats: [{ label: 'Weighted', value: rec.graph.weighted ? 'yes' : 'no' }] });
  rec.graph.nodes.forEach((node) => rec.setNode(node.id, 'candidate'));
  rec.push({ operation: 'Bipartite / DAG', message: 'Graphs can be bipartite, complete, cyclic, acyclic, connected, or disconnected. A DAG is a directed graph with no cycles.', stats: [{ label: 'Acyclic', value: 'check with DFS' }] });
  rec.graph.nodes.forEach((node) => rec.setNode(node.id, 'visited'));
  rec.graph.edges.forEach((edge) => rec.setEdge(edge.id, 'normal'));
  rec.result = 'Graph taxonomy';
  rec.push({ operation: 'Complete', message: 'The same vertices and edges can be classified in several ways. Choose the representation and algorithm that match the graph type.', stats: [], done: true, found: true });
};

const buildRepresentation = (rec: GraphRecorder): void => {
  rec.matrix = buildMatrix(rec.graph);
  rec.matrixHeaders = matrixHeaders(rec.graph);
  rec.push({ operation: 'Adjacency list', message: 'An adjacency list stores only existing neighbors. It is compact for sparse graphs.', stats: [{ label: 'Vertices', value: rec.graph.nodes.length }, { label: 'Edges', value: rec.graph.edges.length }] });
  const first = rec.graph.nodes[0]?.id;
  if (first) {
    rec.setNode(first, 'active');
    const neighbors = sortedNeighbors(rec.graph, first);
    neighbors.forEach((neighbor) => rec.setEdge(neighbor.edgeId, 'candidate'));
    rec.push({ operation: 'Adjacency list row', message: `${first} → [${neighbors.map((neighbor) => neighbor.to).join(', ')}]. This is the adjacency-list row for ${first}.`, stats: [{ label: 'Row', value: neighbors.map((neighbor) => neighbor.to).join(', ') || 'empty' }] });
  }
  rec.push({ operation: 'Adjacency matrix', message: 'The matrix stores a value for every pair. It supports O(1) edge lookup but uses O(V²) space.', stats: [{ label: 'Matrix', value: `${rec.graph.nodes.length}×${rec.graph.nodes.length}` }] });
  rec.graph.nodes.forEach((node) => rec.setNode(node.id, 'visited'));
  rec.result = 'Adjacency list · matrix · edge list';
  rec.push({ operation: 'Complete', message: 'Choose adjacency lists for sparse graphs, matrices for dense graphs or constant-time edge checks, and edge lists for edge-centric algorithms such as Kruskal.', stats: [], done: true, found: true });
};

const buildProperties = (rec: GraphRecorder): void => {
  const n = rec.graph.nodes.length;
  const e = rec.graph.edges.length;
  const maxEdges = rec.graph.directed ? n * (n - 1) : (n * (n - 1)) / 2;
  rec.push({ operation: 'Size', message: `The graph has ${n} vertices and ${e} edges. A sparse graph has far fewer than the maximum ${maxEdges} edges.`, stats: [{ label: 'V', value: n }, { label: 'E', value: e }, { label: 'Max edges', value: maxEdges }] });
  rec.graph.nodes.forEach((node) => {
    const degree = degreeOf(rec.graph, node.id);
    rec.nodeLabels[node.id] = `deg ${degree}`;
    rec.setNode(node.id, degree > 0 ? 'visited' : 'muted');
  });
  rec.push({ operation: 'Degree sum', message: 'In an undirected graph, the sum of all degrees equals twice the number of edges. In a directed graph, indegree and outdegree describe incoming and outgoing edges.', stats: [{ label: 'Degree sum', value: rec.graph.nodes.reduce((sum, node) => sum + degreeOf(rec.graph, node.id), 0) }] });
  rec.result = `Sparse check · ${e} of ${maxEdges} possible edges`;
  rec.push({ operation: 'Complexity', message: 'Adjacency list: O(V + E) traversal. Adjacency matrix: O(V²) traversal. BFS and DFS are O(V + E) with adjacency lists.', stats: [{ label: 'BFS/DFS', value: 'O(V + E)' }], done: true, found: true });
};

const buildMstFundamentals = (rec: GraphRecorder): void => {
  kruskalLike(rec, true);
};

const buildDsuLesson = (rec: GraphRecorder): void => {
  buildDsu(rec);
};

const algorithmBuilders: Record<GraphAlgorithmId, (rec: GraphRecorder, options: GraphOptions, meta: GraphAlgorithmMeta) => void> = {
  intro: (rec) => buildIntro(rec),
  terminology: (rec) => buildTerminology(rec),
  types: (rec) => buildTypes(rec),
  representation: (rec) => buildRepresentation(rec),
  properties: (rec) => buildProperties(rec),
  bfs: (rec, options, meta) => buildBfs(rec, options, meta),
  'dfs-recursive': (rec, options, meta) => buildDfsRecursive(rec, options, meta),
  'dfs-iterative': (rec, options, meta) => buildDfsIterative(rec, options, meta),
  'connected-components': (rec) => buildComponents(rec),
  'cycle-undirected': (rec) => buildCycleUndirected(rec),
  'directed-cycles': (rec) => buildDirectedCycle(rec),
  'topological-kahn': (rec) => buildTopologicalKahn(rec),
  'topological-dfs': (rec) => buildTopologicalDfs(rec),
  bipartite: (rec) => buildBipartite(rec),
  dsu: (rec) => buildDsuLesson(rec),
  'shortest-unweighted': (rec, options, meta) => buildShortestUnweighted(rec, options, meta),
  dijkstra: (rec, options, meta) => buildDijkstra(rec, options, meta),
  'bellman-ford': (rec, options, meta) => buildBellmanFord(rec, options, meta),
  'floyd-warshall': (rec) => buildFloydWarshall(rec),
  'dag-shortest': (rec, options, meta) => buildDagShortest(rec, options, meta),
  'mst-fundamentals': (rec) => buildMstFundamentals(rec),
  kruskal: (rec) => kruskalLike(rec, false),
  prim: (rec, options, meta) => buildPrim(rec, options, meta),
  'bridges-articulation': (rec) => buildBridges(rec),
  kosaraju: (rec) => buildKosaraju(rec),
};

const metaList: GraphAlgorithmMeta[] = [
  {
    id: 'intro',
    title: 'Introduction to Graphs',
    summary: 'Vertices, edges, real-world applications, and how graphs differ from trees.',
    defaultInput: 'A-B; A-C; B-D; C-D; D-E; E-F',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'terminology',
    title: 'Graph Terminology and Components',
    summary: 'Degree, adjacency, paths, cycles, connectivity, self-loops, and parallel edges.',
    defaultInput: 'A-B; A-C; B-C; B-D; C-D; D-E',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'types',
    title: 'Types of Graphs',
    summary: 'Directed, weighted, connected, cyclic, complete, bipartite, and DAG structures.',
    defaultInput: 'A->B:4; A->C:2; B->C:5; B->D:3; C->D:6; D->E:1',
    directed: true,
    weighted: true,
    layout: 'hierarchical',
  },
  {
    id: 'representation',
    title: 'Graph Representation',
    summary: 'Adjacency matrix, adjacency list, edge list, and weighted representation tradeoffs.',
    defaultInput: 'A-B:4; A-C:2; B-C:1; B-D:5; C-D:8; D-E:3',
    directed: false,
    weighted: true,
    layout: 'circular',
  },
  {
    id: 'properties',
    title: 'Graph Properties and Complexity',
    summary: 'Sparse and dense graphs, degree properties, and traversal complexity.',
    defaultInput: 'A-B; A-C; B-D; C-D; D-E; E-F; A-F',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'bfs',
    title: 'Breadth-First Search (BFS)',
    summary: 'Level-by-level traversal using a queue, with distances and traversal order.',
    defaultInput: 'A-B; A-C; B-D; B-E; C-F; D-G; E-G; F-G',
    defaultSource: 'A',
    directed: false,
    weighted: false,
    layout: 'hierarchical',
    requiresSource: true,
    sourceLabel: 'Source',
  },
  {
    id: 'dfs-recursive',
    title: 'Depth-First Search — Recursive',
    summary: 'Recursive exploration, discovery and finish times, recursion stack, and backtracking.',
    defaultInput: 'A-B; A-C; B-D; B-E; C-F; D-G; E-G; F-G',
    defaultSource: 'A',
    directed: false,
    weighted: false,
    layout: 'hierarchical',
    requiresSource: true,
    sourceLabel: 'Source',
  },
  {
    id: 'dfs-iterative',
    title: 'Depth-First Search — Iterative',
    summary: 'Explicit stack DFS with push/pop operations and neighbor ordering.',
    defaultInput: 'A-B; A-C; B-D; B-E; C-F; D-G; E-G; F-G',
    defaultSource: 'A',
    directed: false,
    weighted: false,
    layout: 'hierarchical',
    requiresSource: true,
    sourceLabel: 'Source',
  },
  {
    id: 'connected-components',
    title: 'Connected Components',
    summary: 'Find every disconnected component and label each vertex by component.',
    defaultInput: 'A-B; A-C; B-D; E-F; E-G; H-I',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'cycle-undirected',
    title: 'Cycle Detection in Undirected Graphs',
    summary: 'Use DFS parents and back edges to detect cycles in undirected graphs.',
    defaultInput: 'A-B; B-C; C-A; C-D; D-E; E-F; F-D',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'directed-cycles',
    title: 'Directed Graphs and Cycle Detection',
    summary: 'Three-color DFS distinguishes unvisited, visiting, and completed vertices.',
    defaultInput: 'A->B; B->C; C->A; C->D; D->E; E->D',
    directed: true,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'topological-kahn',
    title: "Topological Sorting — Kahn's Algorithm",
    summary: 'Process zero-indegree vertices with a queue and detect cycles.',
    defaultInput: 'A->C; B->C; B->D; C->E; D->F; E->F',
    directed: true,
    weighted: false,
    layout: 'hierarchical',
  },
  {
    id: 'topological-dfs',
    title: 'Topological Sorting — DFS Approach',
    summary: 'Postorder finishing times reversed into a topological ordering.',
    defaultInput: 'A->C; B->C; B->D; C->E; D->F; E->F',
    directed: true,
    weighted: false,
    layout: 'hierarchical',
  },
  {
    id: 'bipartite',
    title: 'Bipartite Graph Detection',
    summary: 'Two-color BFS/DFS and conflict detection for bipartite graphs.',
    defaultInput: 'A-B; A-C; B-D; C-D; D-E; E-F; F-A',
    directed: false,
    weighted: false,
    layout: 'circular',
  },
  {
    id: 'dsu',
    title: 'Disjoint Set Union (DSU / Union-Find)',
    summary: 'Find, union, path compression, union by rank, and the disjoint-set forest.',
    defaultInput: 'A-B; B-C; C-D; E-F; A-D; F-G',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'shortest-unweighted',
    title: 'Shortest Path in Unweighted Graphs',
    summary: 'BFS distances and parent pointers reconstruct the shortest path.',
    defaultInput: 'A-B; A-C; B-D; C-D; D-E; E-F; C-F',
    defaultSource: 'A',
    defaultDestination: 'F',
    directed: false,
    weighted: false,
    layout: 'hierarchical',
    requiresSource: true,
    requiresDestination: true,
    sourceLabel: 'Source',
    destinationLabel: 'Destination',
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Algorithm",
    summary: 'Priority-queue shortest paths with edge relaxation and a final shortest-path tree.',
    defaultInput: 'A->B:4; A->C:2; B->C:5; B->D:10; C->E:3; E->D:4; D->F:11; E->F:8',
    defaultSource: 'A',
    defaultDestination: 'F',
    directed: true,
    weighted: true,
    layout: 'hierarchical',
    requiresSource: true,
    requiresDestination: true,
    sourceLabel: 'Source',
    destinationLabel: 'Destination',
    parameterNote: 'Dijkstra rejects negative edge weights.',
  },
  {
    id: 'bellman-ford',
    title: 'Bellman-Ford Algorithm',
    summary: 'Repeated edge relaxation supports negative weights and detects negative cycles.',
    defaultInput: 'A->B:4; A->C:5; B->C:-2; C->D:3; B->D:6; D->E:2',
    defaultSource: 'A',
    defaultDestination: 'E',
    directed: true,
    weighted: true,
    layout: 'hierarchical',
    requiresSource: true,
    requiresDestination: true,
    sourceLabel: 'Source',
    destinationLabel: 'Destination',
    allowNegative: true,
  },
  {
    id: 'floyd-warshall',
    title: 'Floyd-Warshall Algorithm',
    summary: 'All-pairs shortest paths using dynamic programming over intermediate vertices.',
    defaultInput: 'A->B:3; A->C:8; B->C:2; B->D:5; C->D:1; D->E:4',
    directed: true,
    weighted: true,
    layout: 'circular',
  },
  {
    id: 'dag-shortest',
    title: 'Shortest Path in Directed Acyclic Graphs',
    summary: 'Topological order plus edge relaxation for linear-time DAG shortest paths.',
    defaultInput: 'A->B:3; A->C:6; B->C:4; B->D:4; C->D:8; C->E:11; D->E:2; D->F:2; E->F:5',
    defaultSource: 'A',
    defaultDestination: 'F',
    directed: true,
    weighted: true,
    layout: 'hierarchical',
    requiresSource: true,
    requiresDestination: true,
    sourceLabel: 'Source',
    destinationLabel: 'Destination',
  },
  {
    id: 'mst-fundamentals',
    title: 'Minimum Spanning Trees — Fundamentals',
    summary: 'Spanning trees, safe edges, cycle avoidance, and minimum total weight.',
    defaultInput: 'A-B:4; A-C:2; B-C:1; B-D:5; C-D:8; C-E:10; D-E:2; D-F:6; E-F:3',
    directed: false,
    weighted: true,
    layout: 'force',
  },
  {
    id: 'kruskal',
    title: "Kruskal's Algorithm",
    summary: 'Sort edges, use DSU cycle checks, and build the minimum spanning tree.',
    defaultInput: 'A-B:4; A-C:2; B-C:1; B-D:5; C-D:8; C-E:10; D-E:2; D-F:6; E-F:3',
    directed: false,
    weighted: true,
    layout: 'force',
  },
  {
    id: 'prim',
    title: "Prim's Algorithm",
    summary: 'Grow an MST from a start vertex by repeatedly choosing the cheapest crossing edge.',
    defaultInput: 'A-B:4; A-C:2; B-C:1; B-D:5; C-D:8; C-E:10; D-E:2; D-F:6; E-F:3',
    defaultSource: 'A',
    directed: false,
    weighted: true,
    layout: 'force',
    requiresSource: true,
    sourceLabel: 'Start',
  },
  {
    id: 'bridges-articulation',
    title: 'Bridges and Articulation Points',
    summary: 'Discovery times and low-link values identify critical edges and vertices.',
    defaultInput: 'A-B; B-C; C-A; C-D; D-E; E-F; F-D; E-G',
    directed: false,
    weighted: false,
    layout: 'force',
  },
  {
    id: 'kosaraju',
    title: "Strongly Connected Components — Kosaraju's Algorithm",
    summary: 'Two DFS passes and a reversed graph reveal strongly connected components.',
    defaultInput: 'A->B; B->C; C->A; B->D; D->E; E->D; E->F; F->G; G->F',
    directed: true,
    weighted: false,
    layout: 'force',
  },
];

export const graphAlgorithmMeta = new Map<GraphAlgorithmId, GraphAlgorithmMeta>(metaList.map((meta) => [meta.id, meta]));

export const getGraphMeta = (id: GraphAlgorithmId): GraphAlgorithmMeta => {
  const meta = graphAlgorithmMeta.get(id);
  if (!meta) throw new Error(`Unknown graph algorithm: ${id}`);
  return meta;
};

export const buildGraphSteps = (id: GraphAlgorithmId, input: string, options: GraphOptions = {}): GraphVizStep[] => {
  const meta = getGraphMeta(id);
  const graph = parseGraphInput(input.trim() || meta.defaultInput);
  const rec = new GraphRecorder(graph, meta, options);
  const builder = algorithmBuilders[id];
  builder(rec, options, meta);
  return rec.steps.length > 0
    ? rec.steps
    : [
        {
          graph,
          positions: rec.positions,
          nodeStates: Object.fromEntries(graph.nodes.map((node) => [node.id, 'neutral' as const])),
          edgeStates: Object.fromEntries(graph.edges.map((edge) => [edge.id, 'normal' as const])),
          nodeGroups: {},
          nodeLabels: {},
          visited: [],
          stack: [],
          queue: [],
          order: [],
          distances: {},
          parents: {},
          indegree: {},
          low: {},
          discovery: {},
          finish: {},
          components: [],
          operation: 'No steps',
          message: 'No execution steps were generated for this graph.',
          stats: [],
          inputSummary: rec.summary,
        },
      ];
};

