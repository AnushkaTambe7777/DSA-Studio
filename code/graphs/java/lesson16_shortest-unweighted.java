static List<Integer> shortestPath(List<List<Integer>> adj, int s, int t) {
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
}
