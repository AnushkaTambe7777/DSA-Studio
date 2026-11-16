static List<Integer> topoKahn(int n, List<List<Integer>> adj) {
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
}
