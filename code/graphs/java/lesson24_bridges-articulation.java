static int timer = 0;
static int[] disc, low;
static boolean[] isArt;
static List<int[]> bridges = new ArrayList<>();

static void dfs(int u, int parent, List<List<Integer>> adj) {
  disc[u] = low[u] = ++timer;
  int children = 0;
  for (int v : adj.get(u)) {
    if (v == parent) continue;
    if (disc[v] != 0) {
      low[u] = Math.min(low[u], disc[v]);
    } else {
      dfs(v, u, adj);
      low[u] = Math.min(low[u], low[v]);
      children++;
      if (low[v] > disc[u]) bridges.add(new int[]{u, v});
      if (parent != -1 && low[v] >= disc[u]) isArt[u] = true;
    }
  }
  if (parent == -1 && children > 1) isArt[u] = true;
}
