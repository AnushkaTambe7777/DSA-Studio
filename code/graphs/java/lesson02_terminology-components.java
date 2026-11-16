static Map<Integer,Integer> degrees(List<List<Integer>> adj) {
  Map<Integer,Integer> deg = new TreeMap<>();
  for (int u = 0; u < adj.size(); u++) deg.put(u, adj.get(u).size());
  return deg;
}

static int undirectedDegree(int u, int[][] edges) {
  int deg = 0;
  for (int[] e : edges) {
    if (e[0] == u) deg++;
    if (e[1] == u) deg++;
  }
  return deg;
}
