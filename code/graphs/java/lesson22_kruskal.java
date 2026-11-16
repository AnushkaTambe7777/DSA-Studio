static int kruskal(int n, int[][] edges) {
  Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
  int[] parent = new int[n];
  for (int i = 0; i < n; i++) parent[i] = i;
  int total = 0, used = 0;
  for (int[] e : edges) {
    int a = find(parent, e[0]), b = find(parent, e[1]);
    if (a != b) {
      parent[b] = a;
      total += e[2];
      used++;
      if (used == n - 1) break;
    }
  }
  return used == n - 1 ? total : -1;
}

static int find(int[] parent, int x) {
  while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
  return x;
}
