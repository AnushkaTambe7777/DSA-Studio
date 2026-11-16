static List<Integer> bfs(List<List<Integer>> adj, int source) {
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
}
