struct Edge { int to; int weight; };
vector<vector<Edge>> adj;

void addDirected(int u, int v, int w) {
  adj[u].push_back({v, w});
}

void addUndirected(int u, int v, int w) {
  adj[u].push_back({v, w});
  adj[v].push_back({u, w});
}
