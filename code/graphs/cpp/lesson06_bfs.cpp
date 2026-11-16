vector<int> bfs(vector<vector<int>>& adj, int source) {
  int n = adj.size();
  vector<int> dist(n, -1), order;
  queue<int> q;
  dist[source] = 0;
  q.push(source);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) {
      if (dist[v] == -1) {
        dist[v] = dist[u] + 1;
        q.push(v);
      }
    }
  }
  return order;
}
