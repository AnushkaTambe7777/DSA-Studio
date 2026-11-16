static void dfs1(int u, List<List<Integer>> adj, boolean[] seen, List<Integer> order) {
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
}
