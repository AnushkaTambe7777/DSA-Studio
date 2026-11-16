static int timer = 0;
static List<Integer> order = new ArrayList<>();
static int[] disc, fin;

static void dfs(int u, List<List<Integer>> adj, boolean[] seen) {
  seen[u] = true;
  disc[u] = ++timer;
  order.add(u);
  for (int v : adj.get(u)) {
    if (!seen[v]) dfs(v, adj, seen);
  }
  fin[u] = ++timer;
}
