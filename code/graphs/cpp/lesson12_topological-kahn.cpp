vector<int> topoKahn(int n, vector<vector<int>>& adj) {
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
  queue<int> q;
  for (int u = 0; u < n; u++) if (indeg[u] == 0) q.push(u);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) {
      if (--indeg[v] == 0) q.push(v);
    }
  }
  if ((int)order.size() != n) return {};
  return order;
}
