import type { GraphAlgorithmId } from '../../lib/viz/graphs/types';

export type GraphLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface GraphLessonData {
  id: string;
  number: number;
  title: string;
  summary: string;
  level: GraphLessonLevel;
  duration: string;
  algorithmId: GraphAlgorithmId;
  initialInput?: string;
  initialSource?: string;
  initialDestination?: string;
  description: string;
  note: string;
  objectives: string[];
  ideas: { title: string; body: string }[];
  complexity: { time: string; space: string; why: string };
  steps: { title: string; detail: string }[];
  mistakes: string[];
  takeaways: string[];
  code: { cpp: string; python: string; java: string };
  codeNote: string;
}

export const graphLessonData: GraphLessonData[] = [
  {
    id: 'introduction',
    number: 1,
    title: 'Introduction to Graphs',
    summary: 'Vertices, edges, real-world applications, and how graphs differ from trees.',
    level: 'Beginner',
    duration: '6 min',
    algorithmId: 'intro',
    description: 'A graph models relationships as vertices connected by edges. Explore how neighborhoods, paths, and connectivity emerge from a simple set of connections.',
    note: 'A graph is defined by V vertices and E edges: G = (V, E). Trees are a special case of graphs.',
    objectives: [
      'Define a graph as a set of vertices and edges.',
      'Distinguish graphs from linear structures and trees.',
      'Recognize graph problems in maps, networks, and dependency systems.',
      'Read a visual graph as an adjacency relationship.',
    ],
    ideas: [
      { title: 'Vertices and edges', body: 'Vertices are entities; edges represent relationships. An edge can be directed or undirected, weighted or unweighted.' },
      { title: 'Graphs vs trees', body: 'A tree is connected and acyclic with V-1 edges. A graph may be disconnected, cyclic, directed, or weighted.' },
      { title: 'Why graphs matter', body: 'Social networks, road maps, dependency graphs, recommendation systems, and state spaces are naturally modeled as graphs.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Most graph algorithms inspect every vertex and every edge once; storage mirrors the adjacency structure.' },
    steps: [
      { title: 'Identify entities', detail: 'Name each vertex. In the default graph, A through F are intersections or people.' },
      { title: 'Identify relationships', detail: 'Each edge joins two vertices. A-B means A and B are directly connected.' },
      { title: 'Read neighborhoods', detail: 'The neighbors of A are every vertex joined to A by one edge.' },
      { title: 'Trace a path', detail: 'A path is a sequence of adjacent vertices, such as A → B → D → E.' },
    ],
    mistakes: ['Confusing a path with a direct edge.', 'Assuming every graph is connected.', 'Forgetting that a tree is a restricted graph.'],
    takeaways: ['Graphs encode relationships, not just sequences.', 'Vertices and edges are the two fundamental graph primitives.', 'Graph algorithms usually cost O(V + E) or more.'],
    code: {
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
  vector<vector<int>> adj(6);
  auto add = [&](int u, int v) { adj[u].push_back(v); adj[v].push_back(u); };
  add(0, 1); add(0, 2); add(1, 3); add(2, 3); add(3, 4); add(4, 5);
  for (int u = 0; u < 6; u++) {
    cout << char('A' + u) << " -> ";
    for (int v : adj[u]) cout << char('A' + v) << ' ';
    cout << endl;
  }
}`,
      python: `adj = {c: [] for c in "ABCDEF"}

def add(u, v):
    adj[u].append(v)
    adj[v].append(u)

for u, v in [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E"), ("E", "F")]:
    add(u, v)

for u in adj:
    print(u, "->", " ".join(adj[u]))`,
      java: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Map<Character, List<Character>> adj = new TreeMap<>();
    for (char c : "ABCDEF".toCharArray()) adj.put(c, new ArrayList<>());
    char[][] edges = {{'A','B'},{'A','C'},{'B','D'},{'C','D'},{'D','E'},{'E','F'}};
    for (char[] e : edges) {
      adj.get(e[0]).add(e[1]);
      adj.get(e[1]).add(e[0]);
    }
    adj.forEach((u, vs) -> System.out.println(u + " -> " + vs));
  }
}`,
    },
    codeNote: 'This adjacency-list representation is the default starting point for traversal algorithms.',
  },
  {
    id: 'terminology-components',
    number: 2,
    title: 'Graph Terminology and Components',
    summary: 'Degree, adjacency, paths, cycles, connectivity, self-loops, and parallel edges.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'terminology',
    description: 'Build precise vocabulary for graphs: degree, path, cycle, connected component, self-loop, and parallel edge.',
    note: 'In an undirected graph, the sum of all degrees equals 2E because every edge contributes to two endpoints.',
    objectives: [
      'Compute degree for directed and undirected graphs.',
      'Identify paths, cycles, and connected components.',
      'Recognize self-loops and parallel edges.',
      'Use terminology precisely when describing an algorithm.',
    ],
    ideas: [
      { title: 'Degree', body: 'Undirected degree counts incident edges. Directed graphs separate in-degree and out-degree.' },
      { title: 'Path and cycle', body: 'A path is a sequence of adjacent vertices. A cycle is a path that returns to its start without repeating edges.' },
      { title: 'Components', body: 'A connected component is a maximal set of vertices reachable from one another.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Degrees and components are computed by scanning adjacency lists once.' },
    steps: [
      { title: 'Count degrees', detail: 'For each vertex, count its incident edges. Vertex D has the largest degree in the default graph.' },
      { title: 'Find a path', detail: 'A → B → D → E is a path because consecutive vertices share an edge.' },
      { title: 'Find a cycle', detail: 'A → B → C → A returns to A and forms a cycle.' },
      { title: 'Check connectivity', detail: 'If every vertex is reachable from every other vertex, the graph is connected.' },
    ],
    mistakes: ['Counting a self-loop as one degree instead of two in undirected degree.', 'Calling any repeated vertex a cycle without checking edges.', 'Mixing in-degree and out-degree.'],
    takeaways: ['Degree is local; connectivity is global.', 'Components partition the vertex set.', 'Precise vocabulary prevents algorithm bugs.'],
    code: {
      cpp: `vector<int> degrees(int n, vector<vector<int>>& adj) {
  vector<int> deg(n, 0);
  for (int u = 0; u < n; u++) deg[u] = adj[u].size();
  return deg;
}

int undirectedDegree(int u, vector<pair<int,int>>& edges) {
  int deg = 0;
  for (auto [a, b] : edges) {
    if (a == u) deg++;
    if (b == u) deg++;
  }
  return deg;
}`,
      python: `def degrees(adj):
    return {u: len(neighbors) for u, neighbors in adj.items()}

def undirected_degree(u, edges):
    total = 0
    for a, b in edges:
        if a == u:
            total += 1
        if b == u:
            total += 1
    return total`,
      java: `static Map<Integer,Integer> degrees(List<List<Integer>> adj) {
  Map<Integer,Integer> deg = new TreeMap<>();
  for (int u = 0; u < adj.size(); u++) deg.put(u, adj.get(u).size());
  return deg;
}

static int undirectedDegree(int u, int[][] edges) {
  int deg = 0;
  for (int[] e : edges) {
    if (e[0] == u) deg++;
    if (e[1] == u) deg++;
  }
  return deg;
}`,
    },
    codeNote: 'The adjacency-list degree is cheap to compute; directed graphs need separate in/out counters.',
  },
  {
    id: 'types-of-graphs',
    number: 3,
    title: 'Types of Graphs',
    summary: 'Directed, weighted, connected, cyclic, complete, bipartite, and DAG structures.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'types',
    description: 'Different graph families enable different algorithms. Learn to recognize directed, weighted, bipartite, and acyclic graphs.',
    note: 'The default graph is directed and weighted, so edge A->B:4 is not the same as B->A.',
    objectives: [
      'Classify graphs by direction and weight.',
      'Recognize DAGs, bipartite graphs, and complete graphs.',
      'Choose representations that match graph type.',
      'Avoid applying undirected assumptions to directed graphs.',
    ],
    ideas: [
      { title: 'Directed vs undirected', body: 'A directed edge has a source and destination. An undirected edge is symmetric.' },
      { title: 'Weighted vs unweighted', body: 'Weights model cost, distance, time, or capacity. Unweighted edges all cost the same.' },
      { title: 'Special families', body: 'DAGs have no directed cycles; bipartite graphs split vertices into two independent sets; complete graphs connect every pair.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Classifying basic graph properties requires a single traversal or edge scan.' },
    steps: [
      { title: 'Check direction', detail: 'Arrows indicate one-way edges. Reverse travel is impossible unless a reverse edge exists.' },
      { title: 'Check weights', detail: 'Numbers on edges are costs. They matter for shortest-path and MST algorithms.' },
      { title: 'Check cycles', detail: 'A directed cycle returns to a vertex while respecting edge directions.' },
      { title: 'Check bipartiteness', detail: 'Try to two-color the graph so every edge crosses colors.' },
    ],
    mistakes: ['Treating a directed edge as bidirectional.', 'Running Dijkstra on negative weights.', 'Assuming a connected graph has no cycles.'],
    takeaways: ['Graph type determines valid algorithms.', 'Directed and weighted are independent properties.', 'DAGs enable topological ordering and linear-time shortest paths.'],
    code: {
      cpp: `struct Edge { int to; int weight; };
vector<vector<Edge>> adj;

void addDirected(int u, int v, int w) {
  adj[u].push_back({v, w});
}

void addUndirected(int u, int v, int w) {
  adj[u].push_back({v, w});
  adj[v].push_back({u, w});
}`,
      python: `adj = {}

def add_directed(u, v, w):
    adj.setdefault(u, []).append((v, w))

def add_undirected(u, v, w):
    add_directed(u, v, w)
    add_directed(v, u, w)

add_directed("A", "B", 4)
add_undirected("C", "D", 2)`,
      java: `record Edge(int to, int weight) {}
List<List<Edge>> adj = new ArrayList<>();

void addDirected(int u, int v, int w) {
  adj.get(u).add(new Edge(v, w));
}

void addUndirected(int u, int v, int w) {
  adj.get(u).add(new Edge(v, w));
  adj.get(v).add(new Edge(u, w));
}`,
    },
    codeNote: 'The same adjacency list supports directed and undirected edges; only insertion differs.',
  },
  {
    id: 'representation',
    number: 4,
    title: 'Graph Representation',
    summary: 'Adjacency matrix, adjacency list, edge list, and weighted representation tradeoffs.',
    level: 'Beginner',
    duration: '8 min',
    algorithmId: 'representation',
    description: 'Represent the same graph as an adjacency list, adjacency matrix, or edge list and understand the tradeoffs.',
    note: 'Adjacency lists suit sparse graphs; matrices suit dense graphs and O(1) edge lookups.',
    objectives: [
      'Build adjacency list, matrix, and edge list representations.',
      'Compare memory and operation costs.',
      'Convert between representations.',
      'Choose a representation for a given algorithm.',
    ],
    ideas: [
      { title: 'Adjacency list', body: 'Store neighbors per vertex. Memory O(V + E); neighbor iteration is fast.' },
      { title: 'Adjacency matrix', body: 'Store a V×V table. Edge lookup O(1) but memory O(V²).' },
      { title: 'Edge list', body: 'Store (u, v, weight) triples. Ideal for Kruskal and global edge scans.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E) or O(V²)', why: 'List and edge-list storage scale with edges; matrices always allocate V² entries.' },
    steps: [
      { title: 'List view', detail: 'Each row lists neighbors and weights. This is the main visualization structure.' },
      { title: 'Matrix view', detail: 'Row u, column v stores the edge weight or 0/∞ when absent.' },
      { title: 'Edge list view', detail: 'Each row is one edge with its weight, independent of vertex order.' },
      { title: 'Compare costs', detail: 'Lists win on sparse graphs; matrices win when edge membership checks dominate.' },
    ],
    mistakes: ['Using a matrix for a huge sparse graph.', 'Forgetting to mirror undirected edges.', 'Confusing 0 weight with “no edge” in a matrix.'],
    takeaways: ['Representation affects performance, not correctness.', 'Most traversal code uses adjacency lists.', 'MST algorithms often prefer edge lists.'],
    code: {
      cpp: `int n = 5;
vector<vector<pair<int,int>>> adj(n);
vector<vector<int>> matrix(n, vector<int>(n, 0));
vector<tuple<int,int,int>> edges;

void add(int u, int v, int w) {
  adj[u].push_back({v, w});
  adj[v].push_back({u, w});
  matrix[u][v] = matrix[v][u] = w;
  edges.push_back({u, v, w});
}

bool hasEdge(int u, int v) {
  return matrix[u][v] != 0;
}`,
      python: `from collections import defaultdict

adj = defaultdict(list)
matrix = [[0] * 5 for _ in range(5)]
edges = []

def add(u, v, w):
    adj[u].append((v, w))
    adj[v].append((u, w))
    matrix[u][v] = matrix[v][u] = w
    edges.append((u, v, w))

def has_edge(u, v):
    return matrix[u][v] != 0`,
      java: `int n = 5;
List<List<int[]>> adj = new ArrayList<>();
int[][] matrix = new int[n][n];
List<int[]> edges = new ArrayList<>();

void add(int u, int v, int w) {
  adj.get(u).add(new int[]{v, w});
  adj.get(v).add(new int[]{u, w});
  matrix[u][v] = matrix[v][u] = w;
  edges.add(new int[]{u, v, w});
}

boolean hasEdge(int u, int v) {
  return matrix[u][v] != 0;
}`,
    },
    codeNote: 'The visualizer switches between list, matrix, and edge-list views without changing the graph.',
  },
  {
    id: 'properties-complexity',
    number: 5,
    title: 'Graph Properties and Complexity',
    summary: 'Sparse and dense graphs, degree properties, and traversal complexity.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'properties',
    description: 'Relate graph density to representation choice and predict traversal costs before running an algorithm.',
    note: 'A graph is sparse when E is close to V and dense when E is close to V².',
    objectives: [
      'Distinguish sparse and dense graphs.',
      'Estimate memory for list and matrix representations.',
      'Predict traversal complexity from V and E.',
      'Use the handshake lemma to sanity-check degrees.',
    ],
    ideas: [
      { title: 'Density', body: 'Density compares actual edges to the maximum possible edges. Dense graphs favor matrices.' },
      { title: 'Handshake lemma', body: 'The sum of undirected degrees is 2E. For directed graphs, total in-degree equals total out-degree equals E.' },
      { title: 'Traversal cost', body: 'BFS and DFS are O(V + E) with adjacency lists but O(V²) with matrices.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Each vertex is discovered once and each adjacency entry is examined once.' },
    steps: [
      { title: 'Count vertices and edges', detail: 'Read V and E from the graph. The default graph has 6 vertices and 7 edges.' },
      { title: 'Estimate density', detail: 'Compare E to V(V-1)/2 for an undirected simple graph.' },
      { title: 'Sum degrees', detail: 'Verify the sum equals twice the number of undirected edges.' },
      { title: 'Predict cost', detail: 'Use O(V + E) for list traversal and O(V²) for matrix traversal.' },
    ],
    mistakes: ['Saying all O(V + E) algorithms are linear in V.', 'Ignoring matrix scan cost.', 'Forgetting self-loops in degree formulas.'],
    takeaways: ['Density guides representation choice.', 'Adjacency lists are usually the safest default.', 'Complexity depends on both representation and graph size.'],
    code: {
      cpp: `double density(int n, int m, bool directed) {
  double possible = directed ? n * (n - 1.0) : n * (n - 1.0) / 2.0;
  return possible == 0 ? 0 : m / possible;
}

bool handshake(vector<int>& deg, int m) {
  int sum = accumulate(deg.begin(), deg.end(), 0);
  return sum == 2 * m;
}

long long traversalCost(int n, int m, bool matrix) {
  return matrix ? 1LL * n * n : 1LL * n + m;
}`,
      python: `def density(n, m, directed=False):
    possible = n * (n - 1) if directed else n * (n - 1) / 2
    return 0 if possible == 0 else m / possible

def handshake(deg, m):
    return sum(deg) == 2 * m

def traversal_cost(n, m, matrix=False):
    return n * n if matrix else n + m`,
      java: `static double density(int n, int m, boolean directed) {
  double possible = directed ? n * (n - 1.0) : n * (n - 1.0) / 2.0;
  return possible == 0 ? 0 : m / possible;
}

static boolean handshake(int[] deg, int m) {
  int sum = 0;
  for (int d : deg) sum += d;
  return sum == 2 * m;
}

static long traversalCost(int n, int m, boolean matrix) {
  return matrix ? 1L * n * n : 1L * n + m;
}`,
    },
    codeNote: 'These formulas explain why the same traversal has different costs under different representations.',
  },
  {
    id: 'bfs',
    number: 6,
    title: 'Breadth-First Search (BFS)',
    summary: 'Level-by-level traversal using a queue, with distances and traversal order.',
    level: 'Beginner',
    duration: '9 min',
    algorithmId: 'bfs',
    description: 'BFS explores a graph in layers. A queue guarantees that all vertices at distance d are processed before any vertex at distance d+1.',
    note: 'BFS is the simplest shortest-path algorithm for unweighted graphs.',
    objectives: [
      'Trace BFS with a queue and visited set.',
      'Compute shortest unweighted distances.',
      'Explain why BFS visits vertices in level order.',
      'Recognize BFS applications such as flood fill and social distance.',
    ],
    ideas: [
      { title: 'Queue discipline', body: 'Enqueue the source, then repeatedly dequeue a vertex and enqueue its unvisited neighbors.' },
      { title: 'Visited on enqueue', body: 'Mark a vertex visited when it enters the queue to avoid duplicate work.' },
      { title: 'Level order', body: 'The queue contains the frontier. Distances increase by one per layer.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex enters the queue once and each adjacency entry is scanned once.' },
    steps: [
      { title: 'Start', detail: 'Enqueue A and mark it visited. A is the only vertex at distance 0.' },
      { title: 'Expand A', detail: 'Dequeue A and enqueue its unvisited neighbors B and C.' },
      { title: 'Expand level 1', detail: 'Process B and C, adding their unvisited neighbors at distance 2.' },
      { title: 'Finish', detail: 'Continue until the queue is empty. The visitation order is level by level.' },
    ],
    mistakes: ['Marking visited on dequeue, which can enqueue duplicates.', 'Forgetting disconnected components.', 'Using BFS for weighted shortest paths.'],
    takeaways: ['BFS uses a queue, not recursion.', 'Unweighted shortest distances are BFS distances.', 'Visited timing is critical for efficiency.'],
    code: {
      cpp: `vector<int> bfs(vector<vector<int>>& adj, int source) {
  int n = adj.size();
  vector<int> dist(n, -1), order;
  queue<int> q;
  dist[source] = 0;
  q.push(source);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        q.push(v);
      }
    }
  }
  return order;
}`,
      python: `from collections import deque

def bfs(adj, source):
    dist = {source: 0}
    order = []
    q = deque([source])
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return order, dist`,
      java: `static List<Integer> bfs(List<List<Integer>> adj, int source) {
  int n = adj.size();
  int[] dist = new int[n];
  Arrays.fill(dist, -1);
  Queue<Integer> q = new ArrayDeque<>();
  List<Integer> order = new ArrayList<>();
  dist[source] = 0;
  q.offer(source);
  while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u)) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        q.offer(v);
      }
    }
  }
  return order;
}`,
    },
    codeNote: 'The distance array doubles as the visited marker when all vertices are initially -1.',
  },
  {
    id: 'dfs-recursive',
    number: 7,
    title: 'Depth-First Search — Recursive',
    summary: 'Recursive exploration, discovery and finish times, recursion stack, and backtracking.',
    level: 'Beginner',
    duration: '9 min',
    algorithmId: 'dfs-recursive',
    description: 'Recursive DFS follows one path as deep as possible before backtracking. The call stack is the explicit depth structure.',
    note: 'DFS does not guarantee shortest paths; it reveals structure such as components, cycles, and finish order.',
    objectives: [
      'Trace recursive DFS and backtracking.',
      'Record discovery and finish times.',
      'Use the recursion stack to understand depth.',
      'Connect DFS to cycle detection and topological sorting.',
    ],
    ideas: [
      { title: 'Go deep first', body: 'From a vertex, immediately recurse into the first unvisited neighbor.' },
      { title: 'Backtrack', body: 'When no unvisited neighbor remains, return to the caller and try its next neighbor.' },
      { title: 'Finish times', body: 'A vertex finishes after all descendants finish. This postorder is central to DAG algorithms.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex and edge is examined once; recursion depth can reach V.' },
    steps: [
      { title: 'Discover A', detail: 'Mark A visited and enter its first neighbor B.' },
      { title: 'Descend', detail: 'Keep entering unvisited neighbors: B → D → G, for example.' },
      { title: 'Backtrack', detail: 'When G has no unvisited neighbor, return to D and explore its remaining neighbors.' },
      { title: 'Finish', detail: 'Record each vertex when its recursive call ends. The finish order is a postorder.' },
    ],
    mistakes: ['Marking visited after recursion, which allows duplicate visits.', 'Assuming DFS finds shortest paths.', 'Ignoring recursion depth limits on large graphs.'],
    takeaways: ['DFS uses the call stack as its LIFO structure.', 'Backtracking is a first-class part of the algorithm.', 'Postorder finish times unlock topological sorting.'],
    code: {
      cpp: `vector<int> order;
vector<int> disc, fin;
int timer = 0;

void dfs(int u, vector<vector<int>>& adj, vector<bool>& seen) {
  seen[u] = true;
  disc[u] = ++timer;
  order.push_back(u);
  for (int v : adj[u]) {
    if (!seen[v]) dfs(v, adj, seen);
  }
  fin[u] = ++timer;
}`,
      python: `def dfs(adj, u, seen, order, disc, fin, timer):
    seen.add(u)
    timer[0] += 1
    disc[u] = timer[0]
    order.append(u)
    for v in adj[u]:
        if v not in seen:
            dfs(adj, v, seen, order, disc, fin, timer)
    timer[0] += 1
    fin[u] = timer[0]`,
      java: `static int timer = 0;
static List<Integer> order = new ArrayList<>();
static int[] disc, fin;

static void dfs(int u, List<List<Integer>> adj, boolean[] seen) {
  seen[u] = true;
  disc[u] = ++timer;
  order.add(u);
  for (int v : adj.get(u)) {
    if (!seen[v]) dfs(v, adj, seen);
  }
  fin[u] = ++timer;
}`,
    },
    codeNote: 'Discovery time is assigned on entry; finish time is assigned after all descendants return.',
  },
  {
    id: 'dfs-iterative',
    number: 8,
    title: 'Depth-First Search — Iterative',
    summary: 'Explicit stack DFS with push/pop operations and neighbor ordering.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'dfs-iterative',
    description: 'Replace recursion with an explicit stack. The stack makes push/pop behavior visible and avoids call-stack limits.',
    note: 'Push neighbors in reverse order if you want the same visitation order as recursive DFS.',
    objectives: [
      'Trace iterative DFS with an explicit stack.',
      'Compare iterative and recursive visitation order.',
      'Control neighbor ordering by push order.',
      'Avoid recursion depth failures on large graphs.',
    ],
    ideas: [
      { title: 'Explicit stack', body: 'The stack stores vertices whose neighbors still need exploration.' },
      { title: 'Visited timing', body: 'Mark a vertex when pushed, or use a state array to avoid duplicate pushes.' },
      { title: 'Order matters', body: 'The last neighbor pushed is the first explored, so reverse pushes reproduce recursive order.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Every vertex is pushed once and every adjacency entry is scanned once.' },
    steps: [
      { title: 'Push source', detail: 'Start with the source on the stack and mark it discovered.' },
      { title: 'Pop', detail: 'Remove the top vertex and append it to the traversal order.' },
      { title: 'Push neighbors', detail: 'Push unvisited neighbors. The most recently pushed is explored next.' },
      { title: 'Repeat', detail: 'Continue until the stack is empty; disconnected vertices need separate starts.' },
    ],
    mistakes: ['Pushing a vertex multiple times before marking it.', 'Forgetting to reverse neighbors when matching recursive order.', 'Using a queue by mistake.'],
    takeaways: ['Iterative DFS makes the LIFO structure explicit.', 'Visited timing controls duplicates.', 'Neighbor push order changes the traversal.'],
    code: {
      cpp: `vector<int> dfsIterative(vector<vector<int>>& adj, int source) {
  vector<bool> seen(adj.size(), false);
  vector<int> order;
  stack<int> st;
  st.push(source);
  seen[source] = true;
  while (!st.empty()) {
    int u = st.top(); st.pop();
    order.push_back(u);
    for (auto it = adj[u].rbegin(); it != adj[u].rend(); ++it) {
      int v = *it;
      if (!seen[v]) {
        seen[v] = true;
        st.push(v);
      }
    }
  }
  return order;
}`,
      python: `def dfs_iterative(adj, source):
    seen = {source}
    order = []
    stack = [source]
    while stack:
        u = stack.pop()
        order.append(u)
        for v in reversed(adj[u]):
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return order`,
      java: `static List<Integer> dfsIterative(List<List<Integer>> adj, int source) {
  boolean[] seen = new boolean[adj.size()];
  List<Integer> order = new ArrayList<>();
  Deque<Integer> stack = new ArrayDeque<>();
  stack.push(source);
  seen[source] = true;
  while (!stack.isEmpty()) {
    int u = stack.pop();
    order.add(u);
    List<Integer> neighbors = adj.get(u);
    for (int i = neighbors.size() - 1; i >= 0; i--) {
      int v = neighbors.get(i);
      if (!seen[v]) {
        seen[v] = true;
        stack.push(v);
      }
    }
  }
  return order;
}`,
    },
    codeNote: 'Reverse iteration is optional; it makes the iterative order match the recursive version.',
  },
  {
    id: 'connected-components',
    number: 9,
    title: 'Connected Components',
    summary: 'Find every disconnected component and label each vertex by component.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'connected-components',
    description: 'A graph may contain several disconnected islands. A loop over all vertices plus DFS or BFS labels each island as a component.',
    note: 'The outer loop is essential: one traversal only reaches one component.',
    objectives: [
      'Find all connected components in an undirected graph.',
      'Label vertices by component id.',
      'Explain why the outer vertex loop matters.',
      'Relate components to DSU and Kruskal cycle checks.',
    ],
    ideas: [
      { title: 'Outer loop', body: 'Scan every vertex. If it is unvisited, start a new traversal and increment the component id.' },
      { title: 'Component labeling', body: 'Every vertex reached in one traversal belongs to the same component.' },
      { title: 'Disconnected graphs', body: 'A single BFS/DFS from one source cannot see other components.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex and edge is processed once across all traversals.' },
    steps: [
      { title: 'Scan vertices', detail: 'Start at A. Traverse its entire component and label it 0.' },
      { title: 'Find unvisited vertex', detail: 'After the first traversal, E is still unvisited, so it starts component 1.' },
      { title: 'Repeat', detail: 'Continue scanning until every vertex has a component label.' },
      { title: 'Count', detail: 'The number of component starts equals the number of connected components.' },
    ],
    mistakes: ['Running one BFS and assuming the graph is connected.', 'Resetting visited between components.', 'Using component logic on directed graphs without SCC semantics.'],
    takeaways: ['Connected components partition an undirected graph.', 'The outer loop is the key pattern.', 'Component count is a basic connectivity metric.'],
    code: {
      cpp: `vector<int> components(vector<vector<int>>& adj) {
  int n = adj.size(), cid = 0;
  vector<int> comp(n, -1);
  for (int s = 0; s < n; s++) {
    if (comp[s] != -1) continue;
    queue<int> q; q.push(s); comp[s] = cid;
    while (!q.empty()) {
      int u = q.front(); q.pop();
      for (int v : adj[u]) {
        if (comp[v] == -1) { comp[v] = cid; q.push(v); }
      }
    }
    cid++;
  }
  return comp;
}`,
      python: `from collections import deque

def components(adj):
    comp = {}
    cid = 0
    for start in adj:
        if start in comp:
            continue
        comp[start] = cid
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in comp:
                    comp[v] = cid
                    q.append(v)
        cid += 1
    return comp, cid`,
      java: `static int[] components(List<List<Integer>> adj) {
  int n = adj.size(), cid = 0;
  int[] comp = new int[n];
  Arrays.fill(comp, -1);
  for (int s = 0; s < n; s++) {
    if (comp[s] != -1) continue;
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(s); comp[s] = cid;
    while (!q.isEmpty()) {
      int u = q.poll();
      for (int v : adj.get(u)) {
        if (comp[v] == -1) { comp[v] = cid; q.offer(v); }
      }
    }
    cid++;
  }
  return comp;
}`,
    },
    codeNote: 'The component id array is both the result and the visited marker.',
  },
  {
    id: 'cycle-undirected',
    number: 10,
    title: 'Cycle Detection in Undirected Graphs',
    summary: 'Use DFS parents and back edges to detect cycles in undirected graphs.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'cycle-undirected',
    description: 'In an undirected graph, a cycle exists when DFS reaches an already visited neighbor that is not the parent of the current vertex.',
    note: 'The parent check prevents treating the edge you just came from as a cycle.',
    objectives: [
      'Detect cycles in undirected graphs with DFS.',
      'Use parent tracking to avoid false positives.',
      'Explain why parallel edges form a cycle.',
      'Relate cycle detection to spanning trees.',
    ],
    ideas: [
      { title: 'Back edge', body: 'An edge to an already visited vertex other than the parent closes a cycle.' },
      { title: 'Parent tracking', body: 'Pass the parent into the recursive call so the immediate reverse edge is ignored.' },
      { title: 'Multiple components', body: 'Run the check from every unvisited vertex.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'DFS examines each edge once and stores visited/parent arrays.' },
    steps: [
      { title: 'Start DFS', detail: 'Begin at A with parent -1 and mark A visited.' },
      { title: 'Follow edges', detail: 'Move to B, then C. The parent chain prevents going straight back.' },
      { title: 'Find back edge', detail: 'From C, edge C-A reaches a visited vertex that is not C’s parent, so a cycle exists.' },
      { title: 'Report', detail: 'Return true immediately; the cycle is A → B → C → A.' },
    ],
    mistakes: ['Forgetting the parent parameter, which flags every edge as a cycle.', 'Only checking one component.', 'Confusing undirected cycle logic with directed color states.'],
    takeaways: ['Parent tracking is mandatory in undirected DFS.', 'A back edge closes a cycle.', 'A graph with V-1 edges and no cycles is a tree.'],
    code: {
      cpp: `bool dfsCycle(int u, int parent, vector<vector<int>>& adj, vector<bool>& seen) {
  seen[u] = true;
  for (int v : adj[u]) {
    if (!seen[v]) {
      if (dfsCycle(v, u, adj, seen)) return true;
    } else if (v != parent) {
      return true;
    }
  }
  return false;
}

bool hasCycle(vector<vector<int>>& adj) {
  vector<bool> seen(adj.size(), false);
  for (int u = 0; u < (int)adj.size(); u++) {
    if (!seen[u] && dfsCycle(u, -1, adj, seen)) return true;
  }
  return false;
}`,
      python: `def dfs_cycle(u, parent, adj, seen):
    seen.add(u)
    for v in adj[u]:
        if v not in seen:
            if dfs_cycle(v, u, adj, seen):
                return True
        elif v != parent:
            return True
    return False

def has_cycle(adj):
    seen = set()
    for u in adj:
        if u not in seen and dfs_cycle(u, None, adj, seen):
            return True
    return False`,
      java: `static boolean dfsCycle(int u, int parent, List<List<Integer>> adj, boolean[] seen) {
  seen[u] = true;
  for (int v : adj.get(u)) {
    if (!seen[v]) {
      if (dfsCycle(v, u, adj, seen)) return true;
    } else if (v != parent) {
      return true;
    }
  }
  return false;
}

static boolean hasCycle(List<List<Integer>> adj) {
  boolean[] seen = new boolean[adj.size()];
  for (int u = 0; u < adj.size(); u++) {
    if (!seen[u] && dfsCycle(u, -1, adj, seen)) return true;
  }
  return false;
}`,
    },
    codeNote: 'Parallel edges also trigger a cycle because the second edge is not the parent edge.',
  },
  {
    id: 'directed-cycles',
    number: 11,
    title: 'Directed Graphs and Cycle Detection',
    summary: 'Three-color DFS distinguishes unvisited, visiting, and completed vertices.',
    level: 'Intermediate',
    duration: '9 min',
    algorithmId: 'directed-cycles',
    description: 'Directed cycles require color states: an edge to a vertex still on the recursion stack proves a directed cycle.',
    note: 'An edge to a finished vertex is a cross or forward edge, not a cycle.',
    objectives: [
      'Use three-color DFS for directed cycle detection.',
      'Distinguish back edges from cross edges.',
      'Explain why undirected parent logic fails on directed graphs.',
      'Connect acyclic directed graphs to topological sorting.',
    ],
    ideas: [
      { title: 'Three colors', body: 'White = unvisited, gray = in progress, black = finished.' },
      { title: 'Back edge', body: 'A gray neighbor is still on the recursion stack, so the edge closes a directed cycle.' },
      { title: 'Finished vertices', body: 'A black neighbor cannot be part of a new cycle through the current path.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex changes color once and each directed edge is inspected once.' },
    steps: [
      { title: 'Color A gray', detail: 'Enter A and mark it in progress.' },
      { title: 'Follow A→B→C', detail: 'B and C become gray as the recursion descends.' },
      { title: 'C→A', detail: 'A is gray, so this edge points back into the active recursion stack.' },
      { title: 'Report cycle', detail: 'A directed cycle exists: A → B → C → A.' },
    ],
    mistakes: ['Using only a visited boolean, which misses the active-stack distinction.', 'Treating every edge to a visited vertex as a cycle.', 'Forgetting to reset colors between components.'],
    takeaways: ['Gray means “on the current path.”', 'A back edge to gray proves a directed cycle.', 'A DAG has no gray back edges.'],
    code: {
      cpp: `bool dfsColor(int u, vector<vector<int>>& adj, vector<int>& color) {
  color[u] = 1;
  for (int v : adj[u]) {
    if (color[v] == 1) return true;
    if (color[v] == 0 && dfsColor(v, adj, color)) return true;
  }
  color[u] = 2;
  return false;
}

bool hasDirectedCycle(vector<vector<int>>& adj) {
  vector<int> color(adj.size(), 0);
  for (int u = 0; u < (int)adj.size(); u++) {
    if (color[u] == 0 && dfsColor(u, adj, color)) return true;
  }
  return false;
}`,
      python: `def dfs_color(u, adj, color):
    color[u] = 1
    for v in adj[u]:
        if color[v] == 1:
            return True
        if color[v] == 0 and dfs_color(v, adj, color):
            return True
    color[u] = 2
    return False

def has_directed_cycle(adj):
    color = {u: 0 for u in adj}
    return any(color[u] == 0 and dfs_color(u, adj, color) for u in adj)`,
      java: `static boolean dfsColor(int u, List<List<Integer>> adj, int[] color) {
  color[u] = 1;
  for (int v : adj.get(u)) {
    if (color[v] == 1) return true;
    if (color[v] == 0 && dfsColor(v, adj, color)) return true;
  }
  color[u] = 2;
  return false;
}

static boolean hasDirectedCycle(List<List<Integer>> adj) {
  int[] color = new int[adj.size()];
  for (int u = 0; u < adj.size(); u++) {
    if (color[u] == 0 && dfsColor(u, adj, color)) return true;
  }
  return false;
}`,
    },
    codeNote: 'Color 1 is the active recursion stack. Only edges to color 1 indicate a directed cycle.',
  },
  {
    id: 'topological-kahn',
    number: 12,
    title: "Topological Sorting — Kahn's Algorithm",
    summary: 'Process zero-indegree vertices with a queue and detect cycles.',
    level: 'Intermediate',
    duration: '9 min',
    algorithmId: 'topological-kahn',
    description: "Kahn's algorithm repeatedly removes a vertex with in-degree zero. If fewer than V vertices are removed, the graph contains a cycle.",
    note: 'A topological order is only possible for a directed acyclic graph (DAG).',
    objectives: [
      'Compute in-degrees for a directed graph.',
      'Trace Kahn’s queue-based topological sort.',
      'Detect cycles when the output is too short.',
      'Apply topological order to dependency scheduling.',
    ],
    ideas: [
      { title: 'In-degree zero', body: 'A vertex with no incoming edges can be placed next because all dependencies are already processed.' },
      { title: 'Queue frontier', body: 'Enqueue all zero-indegree vertices, then decrement neighbors as each vertex is removed.' },
      { title: 'Cycle signal', body: 'If the output has fewer than V vertices, the remaining vertices form a cycle.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex enters the queue once and each edge causes one in-degree decrement.' },
    steps: [
      { title: 'Compute in-degrees', detail: 'Count incoming edges. A and B start with in-degree zero.' },
      { title: 'Enqueue zeros', detail: 'Put A and B in the queue in deterministic order.' },
      { title: 'Remove and relax', detail: 'Dequeue a vertex, append it to the order, and decrement its neighbors’ in-degrees.' },
      { title: 'Check count', detail: 'If all V vertices are output, the order is valid; otherwise a cycle remains.' },
    ],
    mistakes: ['Forgetting to update in-degrees.', 'Assuming the order is unique; multiple valid orders often exist.', 'Running on an undirected graph.'],
    takeaways: ['Kahn’s algorithm is queue-driven.', 'Zero in-degree means “ready.”', 'A short output reveals a cycle.'],
    code: {
      cpp: `vector<int> topoKahn(int n, vector<vector<int>>& adj) {
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
  queue<int> q;
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.push(u);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) {
      if (--indeg[v] == 0) q.push(v);
    }
  }
  if ((int)order.size() != n) return {};
  return order;
}`,
      python: `from collections import deque

def topo_kahn(n, adj):
    indeg = [0] * n
    for u in range(n):
        for v in adj[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []`,
      java: `static List<Integer> topoKahn(int n, List<List<Integer>> adj) {
  int[] indeg = new int[n];
  for (int u = 0; u < n; u++) for (int v : adj.get(u)) indeg[v]++;
  Queue<Integer> q = new ArrayDeque<>();
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.offer(u);
  List<Integer> order = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u)) {
      if (--indeg[v] == 0) q.offer(v);
    }
  }
  return order.size() == n ? order : List.of();
}`,
    },
    codeNote: 'Returning an empty order signals a cycle; callers should treat that as invalid input for scheduling.',
  },
  {
    id: 'topological-dfs',
    number: 13,
    title: 'Topological Sorting — DFS Approach',
    summary: 'Postorder finishing times reversed into a topological ordering.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'topological-dfs',
    description: 'DFS topological sort appends a vertex after all descendants finish, then reverses the finish order.',
    note: 'If DFS finds a back edge to a gray vertex, no topological order exists.',
    objectives: [
      'Trace DFS postorder on a DAG.',
      'Reverse finish order to obtain a topological order.',
      'Detect cycles during the DFS.',
      'Compare DFS and Kahn topological sorting.',
    ],
    ideas: [
      { title: 'Finish after descendants', body: 'A vertex is appended only after every reachable dependent has finished.' },
      { title: 'Reverse postorder', body: 'Reversing the append order places dependencies before dependents.' },
      { title: 'Cycle check', body: 'A gray neighbor during DFS means the graph is not a DAG.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'One DFS pass visits each vertex and edge once.' },
    steps: [
      { title: 'DFS from each vertex', detail: 'Skip vertices already finished. Enter unvisited vertices and recurse.' },
      { title: 'Append on finish', detail: 'When a vertex has no unfinished descendants, append it to the postorder.' },
      { title: 'Reverse', detail: 'Reverse the postorder to get dependencies before dependents.' },
      { title: 'Validate', detail: 'If a back edge was found, report that no topological order exists.' },
    ],
    mistakes: ['Appending on discovery instead of finish.', 'Forgetting to reverse the postorder.', 'Ignoring cycle detection.'],
    takeaways: ['Finish order is the key DFS output.', 'Reverse postorder is a topological order for a DAG.', 'DFS topo sort naturally detects cycles.'],
    code: {
      cpp: `bool dfsTopo(int u, vector<vector<int>>& adj, vector<int>& color, vector<int>& order) {
  color[u] = 1;
  for (int v : adj[u]) {
    if (color[v] == 1) return false;
    if (color[v] == 0 && !dfsTopo(v, adj, color, order)) return false;
  }
  color[u] = 2;
  order.push_back(u);
  return true;
}

vector<int> topoDfs(int n, vector<vector<int>>& adj) {
  vector<int> color(n, 0), order;
  for (int u = 0; u < n; u++) {
    if (color[u] == 0 && !dfsTopo(u, adj, color, order)) return {};
  }
  reverse(order.begin(), order.end());
  return order;
}`,
      python: `def topo_dfs(n, adj):
    color = [0] * n
    order = []

    def visit(u):
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                return False
            if color[v] == 0 and not visit(v):
                return False
        color[u] = 2
        order.append(u)
        return True

    for u in range(n):
        if color[u] == 0 and not visit(u):
            return []
    return order[::-1]`,
      java: `static boolean dfsTopo(int u, List<List<Integer>> adj, int[] color, List<Integer> order) {
  color[u] = 1;
  for (int v : adj.get(u)) {
    if (color[v] == 1) return false;
    if (color[v] == 0 && !dfsTopo(v, adj, color, order)) return false;
  }
  color[u] = 2;
  order.add(u);
  return true;
}

static List<Integer> topoDfs(int n, List<List<Integer>> adj) {
  int[] color = new int[n];
  List<Integer> order = new ArrayList<>();
  for (int u = 0; u < n; u++) {
    if (color[u] == 0 && !dfsTopo(u, adj, color, order)) return List.of();
  }
  Collections.reverse(order);
  return order;
}`,
    },
    codeNote: 'The postorder is reversed only after the entire DFS completes.',
  },
  {
    id: 'bipartite',
    number: 14,
    title: 'Bipartite Graph Detection',
    summary: 'Two-color BFS/DFS and conflict detection for bipartite graphs.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'bipartite',
    description: 'A graph is bipartite when its vertices can be split into two sets with every edge crossing between them. BFS coloring detects conflicts.',
    note: 'An undirected graph is bipartite if and only if it has no odd-length cycle.',
    objectives: [
      'Two-color a graph with BFS or DFS.',
      'Detect color conflicts that disprove bipartiteness.',
      'Connect bipartiteness to odd cycles.',
      'Handle disconnected graphs.',
    ],
    ideas: [
      { title: 'Two colors', body: 'Assign color 0 to a start vertex and color 1 to all its neighbors.' },
      { title: 'Conflict', body: 'If an edge joins two vertices with the same color, the graph is not bipartite.' },
      { title: 'Components', body: 'Start a new color assignment for every uncolored component.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'Each vertex is colored once and each edge is checked once.' },
    steps: [
      { title: 'Color start', detail: 'Assign A color 0 and enqueue it.' },
      { title: 'Color neighbors', detail: 'All neighbors of A receive color 1.' },
      { title: 'Propagate', detail: 'Each newly discovered neighbor receives the opposite color of its parent.' },
      { title: 'Check conflict', detail: 'An edge between equal colors means no valid bipartition exists.' },
    ],
    mistakes: ['Only checking one component.', 'Using more than two colors.', 'Forgetting that self-loops make a graph non-bipartite.'],
    takeaways: ['Bipartite means 2-colorable.', 'Odd cycles are the obstruction.', 'BFS coloring is linear time.'],
    code: {
      cpp: `bool isBipartite(vector<vector<int>>& adj) {
  int n = adj.size();
  vector<int> color(n, -1);
  for (int s = 0; s < n; s++) {
    if (color[s] != -1) continue;
    queue<int> q; q.push(s); color[s] = 0;
    while (!q.empty()) {
      int u = q.front(); q.pop();
      for (int v : adj[u]) {
        if (color[v] == -1) {
          color[v] = color[u] ^ 1;
          q.push(v);
        } else if (color[v] == color[u]) {
          return false;
        }
      }
    }
  }
  return true;
}`,
      python: `from collections import deque

def is_bipartite(adj):
    color = {}
    for start in adj:
        if start in color:
            continue
        color[start] = 0
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in color:
                    color[v] = color[u] ^ 1
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True`,
      java: `static boolean isBipartite(List<List<Integer>> adj) {
  int n = adj.size();
  int[] color = new int[n];
  Arrays.fill(color, -1);
  for (int s = 0; s < n; s++) {
    if (color[s] != -1) continue;
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(s); color[s] = 0;
    while (!q.isEmpty()) {
      int u = q.poll();
      for (int v : adj.get(u)) {
        if (color[v] == -1) {
          color[v] = color[u] ^ 1;
          q.offer(v);
        } else if (color[v] == color[u]) {
          return false;
        }
      }
    }
  }
  return true;
}`,
    },
    codeNote: 'A self-loop immediately conflicts because both endpoints are the same vertex and color.',
  },
  {
    id: 'dsu',
    number: 15,
    title: 'Disjoint Set Union (DSU / Union-Find)',
    summary: 'Find, union, path compression, union by rank, and the disjoint-set forest.',
    level: 'Intermediate',
    duration: '9 min',
    algorithmId: 'dsu',
    description: 'DSU maintains a partition of vertices into disjoint sets. It answers “are these connected?” and merges components efficiently.',
    note: 'Path compression plus union by rank gives nearly constant amortized operations.',
    objectives: [
      'Implement find with path compression.',
      'Implement union by rank or size.',
      'Detect whether two vertices are in the same set.',
      'Use DSU for Kruskal and dynamic connectivity.',
    ],
    ideas: [
      { title: 'Parent forest', body: 'Each set is a tree; the root identifies the set.' },
      { title: 'Path compression', body: 'Point nodes directly at the root during find to flatten future queries.' },
      { title: 'Union by rank', body: 'Attach the shorter tree under the taller tree to keep depth small.' },
    ],
    complexity: { time: 'O(α(V)) amortized', space: 'O(V)', why: 'Inverse Ackermann α grows extremely slowly; operations are effectively constant.' },
    steps: [
      { title: 'Initialize', detail: 'Each vertex is its own parent, so every set has size one.' },
      { title: 'Find roots', detail: 'Follow parent pointers to the root. Compress the path on the way back.' },
      { title: 'Union', detail: 'If roots differ, attach the lower-rank root under the higher-rank root.' },
      { title: 'Query', detail: 'Two vertices are connected exactly when find(u) == find(v).' },
    ],
    mistakes: ['Comparing parents instead of roots.', 'Forgetting path compression.', 'Unioning vertices already in the same set without checking.'],
    takeaways: ['DSU is the standard dynamic connectivity structure.', 'Amortized cost is nearly O(1).', 'Kruskal relies on DSU cycle checks.'],
    code: {
      cpp: `struct DSU {
  vector<int> parent, rank;
  DSU(int n) : parent(n), rank(n, 0) { iota(parent.begin(), parent.end(), 0); }
  int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
  }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (rank[a] < rank[b]) swap(a, b);
    parent[b] = a;
    if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
};`,
      python: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.rank[a] < self.rank[b]:
            a, b = b, a
        self.parent[b] = a
        if self.rank[a] == self.rank[b]:
            self.rank[a] += 1
        return True`,
      java: `static class DSU {
  int[] parent, rank;
  DSU(int n) {
    parent = new int[n]; rank = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
  }
  int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
  }
  boolean union(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
    parent[b] = a;
    if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
}`,
    },
    codeNote: 'union returns false when the endpoints are already connected, which is exactly the cycle signal Kruskal needs.',
  },
  {
    id: 'shortest-unweighted',
    number: 16,
    title: 'Shortest Path in Unweighted Graphs',
    summary: 'BFS distances and parent pointers reconstruct the shortest path.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'shortest-unweighted',
    description: 'In an unweighted graph, the shortest path minimizes edge count. BFS discovers each distance layer in order and parent pointers rebuild the path.',
    note: 'BFS gives shortest paths only when every edge has the same cost.',
    objectives: [
      'Compute shortest unweighted distances from a source.',
      'Store parent pointers for path reconstruction.',
      'Reconstruct the path to a destination.',
      'Explain why BFS cannot handle arbitrary weights.',
    ],
    ideas: [
      { title: 'Distance layers', body: 'BFS processes distance 0, then 1, then 2, so the first discovery is the shortest.' },
      { title: 'Parents', body: 'When discovering v from u, set parent[v] = u. Following parents yields the path.' },
      { title: 'Unreachable', body: 'A vertex left at distance -1 or infinity cannot be reached from the source.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'BFS visits each vertex and edge once; path reconstruction costs O(path length).' },
    steps: [
      { title: 'Initialize', detail: 'Set source distance 0, all others -1, and parent of source to none.' },
      { title: 'BFS', detail: 'Dequeue u, then discover unvisited neighbors with distance[u] + 1.' },
      { title: 'Record parents', detail: 'Set parent[v] = u when v is first discovered.' },
      { title: 'Reconstruct', detail: 'From the destination, follow parents back to the source and reverse.' },
    ],
    mistakes: ['Using DFS for shortest paths.', 'Overwriting parent pointers after first discovery.', 'Forgetting unreachable destinations.'],
    takeaways: ['BFS = shortest edge count.', 'Parents turn distances into actual paths.', 'Weighted graphs need Dijkstra or Bellman-Ford.'],
    code: {
      cpp: `vector<int> shortestPath(vector<vector<int>>& adj, int s, int t) {
  int n = adj.size();
  vector<int> dist(n, -1), parent(n, -1);
  queue<int> q; q.push(s); dist[s] = 0;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        parent[v] = u;
        q.push(v);
      }
    }
  }
  if (dist[t] == -1) return {};
  vector<int> path;
  for (int cur = t; cur != -1; cur = parent[cur]) path.push_back(cur);
  reverse(path.begin(), path.end());
  return path;
}`,
      python: `from collections import deque

def shortest_path(adj, source, target):
    dist = {source: 0}
    parent = {source: None}
    q = deque([source])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                parent[v] = u
                q.append(v)
    if target not in dist:
        return []
    path = []
    cur = target
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return path[::-1]`,
      java: `static List<Integer> shortestPath(List<List<Integer>> adj, int s, int t) {
  int n = adj.size();
  int[] dist = new int[n], parent = new int[n];
  Arrays.fill(dist, -1); Arrays.fill(parent, -1);
  Queue<Integer> q = new ArrayDeque<>();
  q.offer(s); dist[s] = 0;
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        parent[v] = u;
        q.offer(v);
      }
    }
  }
  if (dist[t] == -1) return List.of();
  LinkedList<Integer> path = new LinkedList<>();
  for (int cur = t; cur != -1; cur = parent[cur]) path.addFirst(cur);
  return path;
}`,
    },
    codeNote: 'The first time a vertex is discovered is the shortest unweighted distance to it.',
  },
  {
    id: 'dijkstra',
    number: 17,
    title: "Dijkstra's Algorithm",
    summary: 'Priority-queue shortest paths with edge relaxation and a final shortest-path tree.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'dijkstra',
    description: 'Dijkstra grows a set of finalized vertices, always choosing the smallest tentative distance. Relaxing outgoing edges updates shorter routes.',
    note: 'Dijkstra requires non-negative edge weights. Negative edges break its greedy finalization.',
    objectives: [
      'Trace Dijkstra with a min-priority queue.',
      'Relax edges and update tentative distances.',
      'Explain why finalized vertices never change.',
      'Identify when to use Bellman-Ford instead.',
    ],
    ideas: [
      { title: 'Greedy choice', body: 'The unvisited vertex with the smallest tentative distance is finalized.' },
      { title: 'Relaxation', body: 'If dist[u] + w(u,v) < dist[v], update dist[v] and set parent[v] = u.' },
      { title: 'Non-negative weights', body: 'With negative edges, a later path could improve an already finalized vertex.' },
    ],
    complexity: { time: 'O((V + E) log V)', space: 'O(V + E)', why: 'Binary-heap priority queue operations dominate; each edge can trigger one relaxation.' },
    steps: [
      { title: 'Initialize', detail: 'Set dist[source] = 0 and all other distances to infinity. Push the source.' },
      { title: 'Extract minimum', detail: 'Pop the vertex with the smallest tentative distance.' },
      { title: 'Relax', detail: 'For each outgoing edge, try to improve the neighbor’s distance.' },
      { title: 'Finish', detail: 'Repeat until the destination is finalized or the queue is empty.' },
    ],
    mistakes: ['Using Dijkstra with negative edges.', 'Forgetting stale priority-queue entries.', 'Relaxing incoming edges in a directed graph.'],
    takeaways: ['Dijkstra is greedy plus relaxation.', 'The priority queue selects the next finalized vertex.', 'The parent array defines the shortest-path tree.'],
    code: {
      cpp: `vector<int> dijkstra(int n, vector<vector<pair<int,int>>>& adj, int src) {
  const int INF = 1e9;
  vector<int> dist(n, INF);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  dist[src] = 0; pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d != dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}`,
      python: `import heapq

def dijkstra(adj, source):
    dist = {u: float("inf") for u in adj}
    dist[source] = 0
    pq = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d != dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      java: `static int[] dijkstra(int n, List<List<int[]>> adj, int src) {
  int INF = 1_000_000_000;
  int[] dist = new int[n];
  Arrays.fill(dist, INF);
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  dist[src] = 0; pq.offer(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    int d = cur[0], u = cur[1];
    if (d != dist[u]) continue;
    for (int[] edge : adj.get(u)) {
      int v = edge[0], w = edge[1];
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.offer(new int[]{dist[v], v});
      }
    }
  }
  return dist;
}`,
    },
    codeNote: 'The stale-entry check d != dist[u] is required because a vertex can be pushed multiple times.',
  },
  {
    id: 'bellman-ford',
    number: 18,
    title: 'Bellman-Ford Algorithm',
    summary: 'Repeated edge relaxation supports negative weights and detects negative cycles.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'bellman-ford',
    description: 'Bellman-Ford relaxes every edge V-1 times, allowing shortest paths to propagate through up to V-1 edges. A final pass detects negative cycles.',
    note: 'If any edge can still be relaxed after V-1 rounds, a negative cycle is reachable.',
    objectives: [
      'Trace edge relaxation over multiple rounds.',
      'Support negative edge weights.',
      'Detect reachable negative cycles.',
      'Compare Bellman-Ford with Dijkstra.',
    ],
    ideas: [
      { title: 'Rounds', body: 'After round k, all shortest paths using at most k edges are correct.' },
      { title: 'Negative weights', body: 'Relaxation handles negative edges because it does not finalize vertices greedily.' },
      { title: 'Negative cycle', body: 'A reachable cycle with total weight below zero makes shortest paths undefined.' },
    ],
    complexity: { time: 'O(V · E)', space: 'O(V)', why: 'V-1 full edge scans plus one detection scan.' },
    steps: [
      { title: 'Initialize', detail: 'Set source distance 0 and all others infinity.' },
      { title: 'Relax all edges', detail: 'For each edge (u,v,w), try dist[v] = min(dist[v], dist[u] + w).' },
      { title: 'Repeat V-1 times', detail: 'Each round allows paths with one more edge.' },
      { title: 'Detect cycle', detail: 'A successful relaxation in round V means a reachable negative cycle exists.' },
    ],
    mistakes: ['Running only one relaxation round.', 'Ignoring unreachable vertices with infinite distance.', 'Claiming a negative cycle that is not reachable from the source.'],
    takeaways: ['Bellman-Ford is slower but more general than Dijkstra.', 'V-1 rounds suffice without negative cycles.', 'The extra round is the negative-cycle detector.'],
    code: {
      cpp: `struct Edge { int u, v, w; };

vector<int> bellmanFord(int n, vector<Edge>& edges, int src) {
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[src] = 0;
  for (int i = 0; i < n - 1; i++) {
    for (auto& e : edges) {
      if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
        dist[e.v] = dist[e.u] + e.w;
      }
    }
  }
  for (auto& e : edges) {
    if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
      return {};
    }
  }
  return dist;
}`,
      python: `def bellman_ford(n, edges, source):
    INF = float("inf")
    dist = [INF] * n
    dist[source] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:
        if dist[u] != INF and dist[u] + w < dist[v]:
            return None
    return dist`,
      java: `static int[] bellmanFord(int n, int[][] edges, int src) {
  int INF = 1_000_000_000;
  int[] dist = new int[n];
  Arrays.fill(dist, INF);
  dist[src] = 0;
  for (int i = 0; i < n - 1; i++) {
    for (int[] e : edges) {
      if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) {
        dist[e[1]] = dist[e[0]] + e[2];
      }
    }
  }
  for (int[] e : edges) {
    if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) return null;
  }
  return dist;
}`,
    },
    codeNote: 'Returning null (or an empty result) indicates a reachable negative cycle.',
  },
  {
    id: 'floyd-warshall',
    number: 19,
    title: 'Floyd-Warshall Algorithm',
    summary: 'All-pairs shortest paths using dynamic programming over intermediate vertices.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'floyd-warshall',
    description: 'Floyd-Warshall computes shortest paths between every pair of vertices by considering each vertex as an intermediate point.',
    note: 'The recurrence is dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for each intermediate k.',
    objectives: [
      'Initialize an all-pairs distance matrix.',
      'Apply the intermediate-vertex recurrence.',
      'Detect negative cycles on the diagonal.',
      'Choose Floyd-Warshall for dense all-pairs queries.',
    ],
    ideas: [
      { title: 'Matrix DP', body: 'dist[i][j] stores the best known cost from i to j.' },
      { title: 'Intermediate k', body: 'For each k, allow paths that pass through k to improve every pair.' },
      { title: 'Negative cycles', body: 'If dist[i][i] becomes negative, a negative cycle is reachable from i.' },
    ],
    complexity: { time: 'O(V³)', space: 'O(V²)', why: 'Three nested loops over V, with constant-time relaxation per triple.' },
    steps: [
      { title: 'Build matrix', detail: 'Set direct edge weights, 0 on the diagonal, and infinity where no edge exists.' },
      { title: 'Choose k', detail: 'Treat vertex k as an allowed intermediate.' },
      { title: 'Update pairs', detail: 'For every i and j, test dist[i][k] + dist[k][j].' },
      { title: 'Finish', detail: 'After all k values, the matrix holds all-pairs shortest distances.' },
    ],
    mistakes: ['Using the wrong loop order; k must be the outer loop.', 'Forgetting to initialize the diagonal to 0.', 'Overflowing infinity when adding distances.'],
    takeaways: ['Floyd-Warshall is simple and robust.', 'It supports negative edges but not negative cycles.', 'Loop order k, i, j is mandatory.'],
    code: {
      cpp: `vector<vector<int>> floydWarshall(vector<vector<int>>& dist) {
  int n = dist.size();
  for (int k = 0; k < n; k++) {
    for (int i = 0; i < n; i++) {
      for (int j = 0; j < n; j++) {
        if (dist[i][k] < INT_MAX && dist[k][j] < INT_MAX) {
          dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
        }
      }
    }
  }
  return dist;
}`,
      python: `def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
      java: `static int[][] floydWarshall(int[][] dist) {
  int n = dist.length;
  for (int k = 0; k < n; k++) {
    for (int i = 0; i < n; i++) {
      for (int j = 0; j < n; j++) {
        if (dist[i][k] != Integer.MAX_VALUE && dist[k][j] != Integer.MAX_VALUE) {
          dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
        }
      }
    }
  }
  return dist;
}`,
    },
    codeNote: 'Use a large sentinel instead of true infinity in languages with fixed-width integers.',
  },
  {
    id: 'dag-shortest',
    number: 20,
    title: 'Shortest Path in Directed Acyclic Graphs',
    summary: 'Topological order plus edge relaxation for linear-time DAG shortest paths.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'dag-shortest',
    description: 'In a DAG, topological order guarantees that when a vertex is processed, all paths into it have already been considered. One relaxation pass is enough.',
    note: 'DAG shortest paths handle negative edges because there are no cycles to revisit.',
    objectives: [
      'Combine topological sorting with edge relaxation.',
      'Explain why one pass suffices in a DAG.',
      'Handle negative weights without cycle issues.',
      'Compare DAG shortest paths with Dijkstra and Bellman-Ford.',
    ],
    ideas: [
      { title: 'Topological order', body: 'Every edge points forward, so processing in topological order finalizes distances in one sweep.' },
      { title: 'Relax forward', body: 'For each processed vertex, relax all outgoing edges.' },
      { title: 'Negative edges', body: 'No cycles means negative edges cannot create undefined distances.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Topological sort is linear and each edge is relaxed once.' },
    steps: [
      { title: 'Topologically sort', detail: 'Use Kahn or DFS to order vertices so every edge points forward.' },
      { title: 'Initialize distances', detail: 'Set source distance 0 and all others infinity.' },
      { title: 'Relax in order', detail: 'Process each vertex and relax its outgoing edges.' },
      { title: 'Read result', detail: 'Distances are final after the single pass; unreachable vertices stay infinite.' },
    ],
    mistakes: ['Running the pass in arbitrary vertex order.', 'Using a cyclic graph.', 'Forgetting that unreachable vertices remain infinite.'],
    takeaways: ['DAG shortest paths are linear time.', 'Topological order replaces repeated relaxation.', 'Negative edges are allowed in a DAG.'],
    code: {
      cpp: `vector<int> dagShortest(int n, vector<vector<pair<int,int>>>& adj, int src) {
  vector<int> indeg(n, 0), topo;
  for (int u = 0; u < n; u++) for (auto [v, w] : adj[u]) indeg[v]++;
  queue<int> q;
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.push(u);
  while (!q.empty()) {
    int u = q.front(); q.pop(); topo.push_back(u);
    for (auto [v, w] : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[src] = 0;
  for (int u : topo) {
    if (dist[u] == INF) continue;
    for (auto [v, w] : adj[u]) dist[v] = min(dist[v], dist[u] + w);
  }
  return dist;
}`,
      python: `from collections import deque

def dag_shortest(n, adj, source):
    indeg = [0] * n
    for u in range(n):
        for v, w in adj[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    topo = []
    while q:
        u = q.popleft()
        topo.append(u)
        for v, w in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    dist = [float("inf")] * n
    dist[source] = 0
    for u in topo:
        for v, w in adj[u]:
            dist[v] = min(dist[v], dist[u] + w)
    return dist`,
      java: `static int[] dagShortest(int n, List<List<int[]>> adj, int src) {
  int[] indeg = new int[n];
  for (int u = 0; u < n; u++) for (int[] e : adj.get(u)) indeg[e[0]]++;
  Queue<Integer> q = new ArrayDeque<>();
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.offer(u);
  List<Integer> topo = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll(); topo.add(u);
    for (int[] e : adj.get(u)) if (--indeg[e[0]] == 0) q.offer(e[0]);
  }
  int INF = 1_000_000_000;
  int[] dist = new int[n];
  Arrays.fill(dist, INF);
  dist[src] = 0;
  for (int u : topo) {
    if (dist[u] == INF) continue;
    for (int[] e : adj.get(u)) dist[e[0]] = Math.min(dist[e[0]], dist[u] + e[1]);
  }
  return dist;
}`,
    },
    codeNote: 'The topological order is what makes a single relaxation pass correct.',
  },
  {
    id: 'mst-fundamentals',
    number: 21,
    title: 'Minimum Spanning Trees — Fundamentals',
    summary: 'Spanning trees, safe edges, cycle avoidance, and minimum total weight.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'mst-fundamentals',
    description: 'A spanning tree connects all vertices with exactly V-1 edges and no cycles. A minimum spanning tree minimizes total edge weight.',
    note: 'MSTs require an undirected, connected, weighted graph. Disconnected graphs produce a minimum spanning forest.',
    objectives: [
      'Define a spanning tree and an MST.',
      'Use the cut property to identify safe edges.',
      'Explain why an MST has exactly V-1 edges.',
      'Recognize when only a spanning forest exists.',
    ],
    ideas: [
      { title: 'Spanning tree', body: 'Connected and acyclic, with exactly V-1 edges covering all vertices.' },
      { title: 'Cut property', body: 'The lightest edge crossing any cut is safe to include in some MST.' },
      { title: 'Cycle property', body: 'The heaviest edge on a cycle can be excluded from an MST.' },
    ],
    complexity: { time: 'O(E log E)', space: 'O(V + E)', why: 'Kruskal-style construction sorts edges; Prim with a heap is O(E log V).' },
    steps: [
      { title: 'Check connectivity', detail: 'An MST exists only if the graph is connected.' },
      { title: 'Choose safe edges', detail: 'Use the cut property to justify adding the cheapest crossing edge.' },
      { title: 'Avoid cycles', detail: 'Reject any edge whose endpoints are already connected.' },
      { title: 'Stop at V-1', detail: 'A spanning tree on V vertices has exactly V-1 edges.' },
    ],
    mistakes: ['Running MST on a directed graph.', 'Accepting an edge that creates a cycle.', 'Assuming the MST is unique; equal weights can produce multiple MSTs.'],
    takeaways: ['MST minimizes total weight, not every individual path.', 'V-1 edges is a useful invariant.', 'Kruskal and Prim are two greedy constructions.'],
    code: {
      cpp: `struct DSU {
  vector<int> p, r;
  DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (r[a] < r[b]) swap(a, b);
    p[b] = a; if (r[a] == r[b]) r[a]++;
    return true;
  }
};

bool isSpanningTree(int n, vector<array<int,3>>& edges) {
  DSU dsu(n);
  int used = 0, weight = 0;
  for (auto& e : edges) {
    if (dsu.unite(e[0], e[1])) { used++; weight += e[2]; }
  }
  return used == n - 1;
}`,
      python: `class DSU:
    def __init__(self, n):
        self.p = list(range(n))
    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        self.p[b] = a
        return True

def is_spanning_tree(n, edges):
    dsu = DSU(n)
    used = 0
    for u, v, w in edges:
        if dsu.union(u, v):
            used += 1
    return used == n - 1`,
      java: `static boolean isSpanningTree(int n, int[][] edges) {
  int[] parent = new int[n];
  for (int i = 0; i < n; i++) parent[i] = i;
  int used = 0;
  for (int[] e : edges) {
    int a = find(parent, e[0]), b = find(parent, e[1]);
    if (a != b) { parent[b] = a; used++; }
  }
  return used == n - 1;
}

static int find(int[] parent, int x) {
  while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
  return x;
}`,
    },
    codeNote: 'A valid spanning tree uses exactly V-1 successful unions; fewer means the graph is disconnected.',
  },
  {
    id: 'kruskal',
    number: 22,
    title: "Kruskal's Algorithm",
    summary: 'Sort edges, use DSU cycle checks, and build the minimum spanning tree.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'kruskal',
    description: "Kruskal's algorithm processes edges from cheapest to most expensive, accepting an edge only when it connects two different DSU components.",
    note: 'Sorting dominates the runtime. DSU makes each accept/reject decision nearly constant time.',
    objectives: [
      'Sort edges by weight.',
      'Use DSU to reject cycle-forming edges.',
      'Trace Kruskal to V-1 accepted edges.',
      'Explain why the greedy choice is safe.',
    ],
    ideas: [
      { title: 'Global greedy', body: 'Consider the globally cheapest edge first.' },
      { title: 'Cycle check', body: 'If find(u) == find(v), the edge closes a cycle and is rejected.' },
      { title: 'Stop early', body: 'Once V-1 edges are accepted, the MST is complete.' },
    ],
    complexity: { time: 'O(E log E)', space: 'O(V + E)', why: 'Sorting edges dominates; DSU operations are amortized nearly constant.' },
    steps: [
      { title: 'Sort', detail: 'Order all edges by nondecreasing weight.' },
      { title: 'Scan', detail: 'Take the next cheapest edge and compare its endpoint roots.' },
      { title: 'Accept or reject', detail: 'Accept different roots and union them; reject same-root edges.' },
      { title: 'Finish', detail: 'Stop after V-1 accepted edges or when all edges are scanned.' },
    ],
    mistakes: ['Forgetting to sort by weight.', 'Using a visited set instead of DSU.', 'Continuing after V-1 edges are accepted.'],
    takeaways: ['Kruskal is edge-centric.', 'DSU is the cycle detector.', 'The result is a minimum spanning forest if disconnected.'],
    code: {
      cpp: `struct DSU {
  vector<int> p, r;
  DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (r[a] < r[b]) swap(a, b);
    p[b] = a; if (r[a] == r[b]) r[a]++;
    return true;
  }
};

int kruskal(int n, vector<array<int,3>>& edges) {
  sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
  DSU dsu(n);
  int total = 0, used = 0;
  for (auto& e : edges) {
    if (dsu.unite(e[0], e[1])) { total += e[2]; used++; }
    if (used == n - 1) break;
  }
  return used == n - 1 ? total : -1;
}`,
      python: `class DSU:
    def __init__(self, n):
        self.p = list(range(n))
    def find(self, x):
        if self.p[x] != x:
            self.p[x] = self.find(self.p[x])
        return self.p[x]
    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        self.p[b] = a
        return True

def kruskal(n, edges):
    dsu = DSU(n)
    total = used = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if dsu.union(u, v):
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1`,
      java: `static int kruskal(int n, int[][] edges) {
  Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
  int[] parent = new int[n];
  for (int i = 0; i < n; i++) parent[i] = i;
  int total = 0, used = 0;
  for (int[] e : edges) {
    int a = find(parent, e[0]), b = find(parent, e[1]);
    if (a != b) {
      parent[b] = a;
      total += e[2];
      used++;
      if (used == n - 1) break;
    }
  }
  return used == n - 1 ? total : -1;
}

static int find(int[] parent, int x) {
  while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
  return x;
}`,
    },
    codeNote: 'A -1 result means the graph is disconnected and only a spanning forest exists.',
  },
  {
    id: 'prim',
    number: 23,
    title: "Prim's Algorithm",
    summary: 'Grow an MST from a start vertex by repeatedly choosing the cheapest crossing edge.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'prim',
    description: "Prim's algorithm grows one tree from a start vertex. At each step it adds the cheapest edge connecting the tree to a new vertex.",
    note: 'Prim is vertex-centric: it maintains a frontier of cheapest edges into the growing tree.',
    objectives: [
      'Grow an MST from a chosen start vertex.',
      'Use a priority queue for the cheapest crossing edge.',
      'Trace in-tree and out-of-tree sets.',
      'Compare Prim with Kruskal.',
    ],
    ideas: [
      { title: 'Growing tree', body: 'Start with one vertex. The tree expands by one vertex per accepted edge.' },
      { title: 'Crossing edges', body: 'The priority queue stores the cheapest known edge from the tree to each outside vertex.' },
      { title: 'Key values', body: 'key[v] is the cheapest edge weight connecting v to the current tree.' },
    ],
    complexity: { time: 'O(E log V)', space: 'O(V + E)', why: 'Each edge may update a heap key; heap operations cost log V.' },
    steps: [
      { title: 'Start', detail: 'Set the start vertex key to 0 and all others to infinity.' },
      { title: 'Extract', detail: 'Choose the outside vertex with the smallest key and add it to the tree.' },
      { title: 'Update frontier', detail: 'For each neighbor, lower its key if the new edge is cheaper.' },
      { title: 'Repeat', detail: 'Continue until all reachable vertices are in the tree.' },
    ],
    mistakes: ['Using an edge list instead of a frontier.', 'Forgetting to check whether a vertex is already in the tree.', 'Assuming Prim works on disconnected graphs as a single tree.'],
    takeaways: ['Prim grows a connected tree.', 'The heap stores cheapest crossing edges.', 'Dense graphs often favor a simple Prim implementation.'],
    code: {
      cpp: `int prim(int n, vector<vector<pair<int,int>>>& adj, int start) {
  const int INF = 1e9;
  vector<int> key(n, INF);
  vector<bool> inMST(n, false);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  key[start] = 0; pq.push({0, start});
  int total = 0, used = 0;
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (inMST[u]) continue;
    inMST[u] = true; total += w; used++;
    for (auto [v, wt] : adj[u]) {
      if (!inMST[v] && wt < key[v]) {
        key[v] = wt;
        pq.push({wt, v});
      }
    }
  }
  return used == n ? total : -1;
}`,
      python: `import heapq

def prim(adj, start):
    key = {u: float("inf") for u in adj}
    key[start] = 0
    in_mst = set()
    total = 0
    pq = [(0, start)]
    while pq:
        w, u = heapq.heappop(pq)
        if u in in_mst:
            continue
        in_mst.add(u)
        total += w
        for v, wt in adj[u]:
            if v not in in_mst and wt < key[v]:
                key[v] = wt
                heapq.heappush(pq, (wt, v))
    return total if len(in_mst) == len(adj) else -1`,
      java: `static int prim(int n, List<List<int[]>> adj, int start) {
  int INF = 1_000_000_000;
  int[] key = new int[n];
  Arrays.fill(key, INF);
  boolean[] inMST = new boolean[n];
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  key[start] = 0; pq.offer(new int[]{0, start});
  int total = 0, used = 0;
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    int w = cur[0], u = cur[1];
    if (inMST[u]) continue;
    inMST[u] = true; total += w; used++;
    for (int[] e : adj.get(u)) {
      int v = e[0], wt = e[1];
      if (!inMST[v] && wt < key[v]) {
        key[v] = wt;
        pq.offer(new int[]{wt, v});
      }
    }
  }
  return used == n ? total : -1;
}`,
    },
    codeNote: 'Stale heap entries are harmless because inMST[u] skips vertices already added.',
  },
  {
    id: 'bridges-articulation',
    number: 24,
    title: 'Bridges and Articulation Points',
    summary: 'Discovery times and low-link values identify critical edges and vertices.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'bridges-articulation',
    description: 'A bridge is an edge whose removal disconnects the graph. An articulation point is a vertex whose removal disconnects the graph. Tarjan’s low-link values find both in linear time.',
    note: 'For a tree edge u→v, if low[v] > disc[u], the edge is a bridge.',
    objectives: [
      'Compute discovery and low-link values with DFS.',
      'Identify bridges and articulation points.',
      'Handle the DFS root specially for articulation points.',
      'Apply the algorithm to network reliability.',
    ],
    ideas: [
      { title: 'Discovery time', body: 'disc[u] records when DFS first visits u.' },
      { title: 'Low-link', body: 'low[u] is the smallest discovery time reachable from u’s subtree using at most one back edge.' },
      { title: 'Critical structures', body: 'low[v] > disc[u] means the subtree cannot reach above u without the edge u-v.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)', why: 'One DFS computes both arrays; every edge is inspected once.' },
    steps: [
      { title: 'DFS discovery', detail: 'Assign disc[u] and initialize low[u] to the same value.' },
      { title: 'Recurse', detail: 'Visit children and propagate their low-link values upward.' },
      { title: 'Bridge test', detail: 'If low[child] > disc[u], edge u-child is a bridge.' },
      { title: 'Articulation test', detail: 'A non-root u is critical if some child has low[child] >= disc[u].' },
    ],
    mistakes: ['Using >= for bridge detection instead of >.', 'Forgetting the root special case for articulation points.', 'Ignoring the parent edge in undirected DFS.'],
    takeaways: ['Bridges are edges; articulation points are vertices.', 'Low-link values encode alternate routes.', 'Both are found in one linear DFS.'],
    code: {
      cpp: `int timer = 0;
vector<int> disc, low;
vector<bool> isArt;
vector<pair<int,int>> bridges;

void dfs(int u, int parent, vector<vector<int>>& adj) {
  disc[u] = low[u] = ++timer;
  int children = 0;
  for (int v : adj[u]) {
    if (v == parent) continue;
    if (disc[v]) {
      low[u] = min(low[u], disc[v]);
    } else {
      dfs(v, u, adj);
      low[u] = min(low[u], low[v]);
      children++;
      if (low[v] > disc[u]) bridges.push_back({u, v});
      if (parent != -1 && low[v] >= disc[u]) isArt[u] = true;
    }
  }
  if (parent == -1 && children > 1) isArt[u] = true;
}`,
      python: `def find_critical(n, adj):
    disc = [0] * n
    low = [0] * n
    is_art = [False] * n
    bridges = []
    timer = [0]

    def dfs(u, parent):
        timer[0] += 1
        disc[u] = low[u] = timer[0]
        children = 0
        for v in adj[u]:
            if v == parent:
                continue
            if disc[v]:
                low[u] = min(low[u], disc[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                children += 1
                if low[v] > disc[u]:
                    bridges.append((u, v))
                if parent != -1 and low[v] >= disc[u]:
                    is_art[u] = True
        if parent == -1 and children > 1:
            is_art[u] = True

    for u in range(n):
        if not disc[u]:
            dfs(u, -1)
    return bridges, is_art`,
      java: `static int timer = 0;
static int[] disc, low;
static boolean[] isArt;
static List<int[]> bridges = new ArrayList<>();

static void dfs(int u, int parent, List<List<Integer>> adj) {
  disc[u] = low[u] = ++timer;
  int children = 0;
  for (int v : adj.get(u)) {
    if (v == parent) continue;
    if (disc[v] != 0) {
      low[u] = Math.min(low[u], disc[v]);
    } else {
      dfs(v, u, adj);
      low[u] = Math.min(low[u], low[v]);
      children++;
      if (low[v] > disc[u]) bridges.add(new int[]{u, v});
      if (parent != -1 && low[v] >= disc[u]) isArt[u] = true;
    }
  }
  if (parent == -1 && children > 1) isArt[u] = true;
}`,
    },
    codeNote: 'The root of a DFS tree is an articulation point only if it has more than one DFS child.',
  },
  {
    id: 'kosaraju',
    number: 25,
    title: "Strongly Connected Components — Kosaraju's Algorithm",
    summary: 'Two DFS passes and a reversed graph reveal strongly connected components.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'kosaraju',
    description: 'Kosaraju’s algorithm finds strongly connected components with two DFS passes: finish order on the original graph, then DFS on the reversed graph in reverse finish order.',
    note: 'Two vertices are strongly connected when each can reach the other.',
    objectives: [
      'Compute DFS finish order on the original graph.',
      'Build and traverse the reversed graph.',
      'Extract strongly connected components.',
      'Explain why the two-pass method is correct.',
    ],
    ideas: [
      { title: 'First pass', body: 'DFS the original graph and record vertices by finish time.' },
      { title: 'Reverse graph', body: 'Reverse every edge. Edges between SCCs now point backward.' },
      { title: 'Second pass', body: 'Process vertices in reverse finish order; each DFS tree is one SCC.' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V + E)', why: 'Two DFS traversals plus one reversed adjacency list construction.' },
    steps: [
      { title: 'First DFS', detail: 'Traverse the original graph and push vertices onto a finish-order stack.' },
      { title: 'Reverse edges', detail: 'Build the transpose graph with every edge direction flipped.' },
      { title: 'Second DFS', detail: 'Pop vertices from the stack and DFS the reversed graph.' },
      { title: 'Collect SCCs', detail: 'Each second-pass traversal discovers exactly one strongly connected component.' },
    ],
    mistakes: ['Skipping the reverse graph.', 'Processing finish order in the wrong direction.', 'Confusing SCCs with connected components of an undirected graph.'],
    takeaways: ['SCCs require directed reachability in both directions.', 'Kosaraju uses two linear DFS passes.', 'The transpose graph isolates SCC boundaries.'],
    code: {
      cpp: `void dfs1(int u, vector<vector<int>>& adj, vector<bool>& seen, vector<int>& order) {
  seen[u] = true;
  for (int v : adj[u]) if (!seen[v]) dfs1(v, adj, seen, order);
  order.push_back(u);
}

void dfs2(int u, vector<vector<int>>& rev, vector<bool>& seen, vector<int>& comp) {
  seen[u] = true;
  comp.push_back(u);
  for (int v : rev[u]) if (!seen[v]) dfs2(v, rev, seen, comp);
}

vector<vector<int>> kosaraju(int n, vector<vector<int>>& adj) {
  vector<bool> seen(n, false);
  vector<int> order;
  for (int u = 0; u < n; u++) if (!seen[u]) dfs1(u, adj, seen, order);
  vector<vector<int>> rev(n);
  for (int u = 0; u < n; u++) for (int v : adj[u]) rev[v].push_back(u);
  fill(seen.begin(), seen.end(), false);
  vector<vector<int>> comps;
  for (int i = n - 1; i >= 0; i--) {
    int u = order[i];
    if (!seen[u]) {
      vector<int> comp;
      dfs2(u, rev, seen, comp);
      comps.push_back(comp);
    }
  }
  return comps;
}`,
      python: `def kosaraju(n, adj):
    seen = [False] * n
    order = []

    def dfs1(u):
        seen[u] = True
        for v in adj[u]:
            if not seen[v]:
                dfs1(v)
        order.append(u)

    for u in range(n):
        if not seen[u]:
            dfs1(u)

    rev = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]:
            rev[v].append(u)

    seen = [False] * n
    comps = []

    def dfs2(u, comp):
        seen[u] = True
        comp.append(u)
        for v in rev[u]:
            if not seen[v]:
                dfs2(v, comp)

    for u in reversed(order):
        if not seen[u]:
            comp = []
            dfs2(u, comp)
            comps.append(comp)
    return comps`,
      java: `static void dfs1(int u, List<List<Integer>> adj, boolean[] seen, List<Integer> order) {
  seen[u] = true;
  for (int v : adj.get(u)) if (!seen[v]) dfs1(v, adj, seen, order);
  order.add(u);
}

static void dfs2(int u, List<List<Integer>> rev, boolean[] seen, List<Integer> comp) {
  seen[u] = true;
  comp.add(u);
  for (int v : rev.get(u)) if (!seen[v]) dfs2(v, rev, seen, comp);
}

static List<List<Integer>> kosaraju(int n, List<List<Integer>> adj) {
  boolean[] seen = new boolean[n];
  List<Integer> order = new ArrayList<>();
  for (int u = 0; u < n; u++) if (!seen[u]) dfs1(u, adj, seen, order);
  List<List<Integer>> rev = new ArrayList<>();
  for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
  for (int u = 0; u < n; u++) for (int v : adj.get(u)) rev.get(v).add(u);
  Arrays.fill(seen, false);
  List<List<Integer>> comps = new ArrayList<>();
  for (int i = n - 1; i >= 0; i--) {
    int u = order.get(i);
    if (!seen[u]) {
      List<Integer> comp = new ArrayList<>();
      dfs2(u, rev, seen, comp);
      comps.add(comp);
    }
  }
  return comps;
}`,
    },
    codeNote: 'Processing the finish-order stack in reverse on the transpose graph yields SCCs one by one.',
  },
];
