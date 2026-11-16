bool dfsTopo(int u, vector<vector<int>>& adj, vector<int>& color, vector<int>& order) {
  color[u] = 1;
  for (int v : adj[u]) {
    if (color[v] == 1) return false;
    if (color[v] == 0 && !dfsTopo(v, adj, color, order)) return false;
  }
  color[u] = 2;
  order.push_back(u);
  return true;
}

vector<int> topoDfs(int n, vector<vector<int>>& adj) {
  vector<int> color(n, 0), order;
  for (int u = 0; u < n; u++) {
    if (color[u] == 0 && !dfsTopo(u, adj, color, order)) return {};
  }
  reverse(order.begin(), order.end());
  return order;
}
