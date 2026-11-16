static boolean dfsColor(int u, List<List<Integer>> adj, int[] color) {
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
}
