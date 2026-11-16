vector<int> dagShortest(int n, vector<vector<pair<int,int>>>& adj, int src) {
  vector<int> indeg(n, 0), topo;
  for (int u = 0; u < n; u++) for (auto [v, w] : adj[u]) indeg[v]++;
  queue<int> q;
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.push(u);
  while (!q.empty()) {
    int u = q.front(); q.pop(); topo.push_back(u);
    for (auto [v, w] : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  const int INF = 1e9;
  vector<int> dist(n, INF);
  dist[src] = 0;
  for (int u : topo) {
    if (dist[u] == INF) continue;
    for (auto [v, w] : adj[u]) dist[v] = min(dist[v], dist[u] + w);
  }
  return dist;
}
