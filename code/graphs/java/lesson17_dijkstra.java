static int[] dijkstra(int n, List<List<int[]>> adj, int src) {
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
}
