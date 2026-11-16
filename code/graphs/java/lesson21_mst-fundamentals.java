static boolean isSpanningTree(int n, int[][] edges) {
  int[] parent = new int[n];
  for (int i = 0; i < n; i++) parent[i] = i;
  int used = 0;
  for (int[] e : edges) {
    int a = find(parent, e[0]), b = find(parent, e[1]);
    if (a != b) { parent[b] = a; used++; }
  }
  return used == n - 1;
}

static int find(int[] parent, int x) {
  while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
  return x;
}
