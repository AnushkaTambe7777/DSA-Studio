vector<int> shortestPath(vector<vector<int>>& adj, int s, int t) {
  int n = adj.size();
  vector<int> dist(n, -1), parent(n, -1);
  queue<int> q; q.push(s); dist[s] = 0;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        parent[v] = u;
        q.push(v);
      }
    }
  }
  if (dist[t] == -1) return {};
  vector<int> path;
  for (int cur = t; cur != -1; cur = parent[cur]) path.push_back(cur);
  reverse(path.begin(), path.end());
  return path;
}
