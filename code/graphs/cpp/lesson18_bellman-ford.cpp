struct Edge { int u, v, w; };

vector<int> bellmanFord(int n, vector<Edge>& edges, int src) {
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[src] = 0;
  for (int i = 0; i < n - 1; i++) {
    for (auto& e : edges) {
      if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
        dist[e.v] = dist[e.u] + e.w;
      }
    }
  }
  for (auto& e : edges) {
    if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
      return {};
    }
  }
  return dist;
}
