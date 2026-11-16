int n = 5;
List<List<int[]>> adj = new ArrayList<>();
int[][] matrix = new int[n][n];
List<int[]> edges = new ArrayList<>();

void add(int u, int v, int w) {
  adj.get(u).add(new int[]{v, w});
  adj.get(v).add(new int[]{u, w});
  matrix[u][v] = matrix[v][u] = w;
  edges.add(new int[]{u, v, w});
}

boolean hasEdge(int u, int v) {
  return matrix[u][v] != 0;
}
