static int[] bellmanFord(int n, int[][] edges, int src) {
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
}
