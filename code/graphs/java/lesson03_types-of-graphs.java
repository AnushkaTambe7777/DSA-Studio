record Edge(int to, int weight) {}
List<List<Edge>> adj = new ArrayList<>();

void addDirected(int u, int v, int w) {
  adj.get(u).add(new Edge(v, w));
}

void addUndirected(int u, int v, int w) {
  adj.get(u).add(new Edge(v, w));
  adj.get(v).add(new Edge(u, w));
}
