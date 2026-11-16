bool dfsColor(int u, vector<vector<int>>& adj, vector<int>& color) {
  color[u] = 1;
  for (int v : adj[u]) {
    if (color[v] == 1) return true;
    if (color[v] == 0 && dfsColor(v, adj, color)) return true;
  }
  color[u] = 2;
  return false;
}

bool hasDirectedCycle(vector<vector<int>>& adj) {
  vector<int> color(adj.size(), 0);
  for (int u = 0; u < (int)adj.size(); u++) {
    if (color[u] == 0 && dfsColor(u, adj, color)) return true;
  }
  return false;
}
