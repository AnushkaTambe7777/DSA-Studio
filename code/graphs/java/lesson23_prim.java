static int prim(int n, List<List<int[]>> adj, int start) {
  int INF = 1_000_000_000;
  int[] key = new int[n];
  Arrays.fill(key, INF);
  boolean[] inMST = new boolean[n];
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  key[start] = 0; pq.offer(new int[]{0, start});
  int total = 0, used = 0;
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    int w = cur[0], u = cur[1];
    if (inMST[u]) continue;
    inMST[u] = true; total += w; used++;
    for (int[] e : adj.get(u)) {
      int v = e[0], wt = e[1];
      if (!inMST[v] && wt < key[v]) {
        key[v] = wt;
        pq.offer(new int[]{wt, v});
      }
    }
  }
  return used == n ? total : -1;
}
