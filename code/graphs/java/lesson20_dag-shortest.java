static int[] dagShortest(int n, List<List<int[]>> adj, int src) {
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
}
