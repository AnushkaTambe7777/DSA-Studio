static boolean dfsCycle(int u, int parent, List<List<Integer>> adj, boolean[] seen) {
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
}
