static boolean dfsTopo(int u, List<List<Integer>> adj, int[] color, List<Integer> order) {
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
}
