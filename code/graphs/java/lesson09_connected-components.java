static int[] components(List<List<Integer>> adj) {
  int n = adj.size(), cid = 0;
  int[] comp = new int[n];
  Arrays.fill(comp, -1);
  for (int s = 0; s < n; s++) {
    if (comp[s] != -1) continue;
    Queue<Integer> q = new ArrayDeque<>();
    q.offer(s); comp[s] = cid;
    while (!q.isEmpty()) {
      int u = q.poll();
      for (int v : adj.get(u)) {
        if (comp[v] == -1) { comp[v] = cid; q.offer(v); }
      }
    }
    cid++;
  }
  return comp;
}
