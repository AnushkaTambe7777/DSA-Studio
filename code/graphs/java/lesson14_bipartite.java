static boolean isBipartite(List<List<Integer>> adj) {
  int n = adj.size();
  int[] color = new int[n];
  Arrays.fill(color, -1);
  for (int s = 0; s < n; s++) {
    if (color[s] != -1) continue;
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(s); color[s] = 0;
    while (!q.isEmpty()) {
      int u = q.poll();
      for (int v : adj.get(u)) {
        if (color[v] == -1) {
          color[v] = color[u] ^ 1;
          q.offer(v);
        } else if (color[v] == color[u]) {
          return false;
        }
      }
    }
  }
  return true;
}
